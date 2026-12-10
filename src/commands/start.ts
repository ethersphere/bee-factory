import chalk from 'chalk';
import { createSpinner } from '../ui/spinner';
import { ethers } from 'ethers';

import {
  ANVIL_CONTAINER,
  ANVIL_IMAGE,
  ANVIL_PORT,
  BEE_NODES,
  BEE_LOCAL_IMAGE,
  BEE_REPO_URL,
  NodeConfig,
  hostPort,
} from '../config';
import { deployContracts, ContractAddresses } from '../blockchain/deploy';
import { fundNodes } from '../blockchain/fund';
import { hasSnapshot, applySnapshot, saveSnapshot, resyncChainClock } from '../blockchain/snapshot';
import { generateAllKeystores } from '../keystore';
import {
  cleanupAll,
  pullImageIfNeeded,
  beeImageExists,
  buildBeeImage,
  createNetwork,
  startAnvil,
  startBeeNodeWithTag,
  waitForHttp,
  waitForContainerHttp,
  waitForBeeReady,
  formPeerMesh,
  waitForRchashReady,
  mineRedistributionRound,
  waitForListenersPastBurst,
  getQueenBootnodeAddr,
  hubImageName,
  tryPullPrebuiltImages,
  restoreAnvilState,
} from '../docker/manager';
import { generateTraffic } from '../services/traffic_generator';
import { assertPortsFree } from '../ports';

export interface StartOptions {
  tag: string;
  fresh: boolean;
  blockTime: number | undefined;
  portOffset: number;
}

export async function start(options: StartOptions): Promise<void> {
  const { portOffset } = options;

  console.log(chalk.bold.cyan('\nbee-factory — Local Bee Stack'));
  console.log(chalk.dim('────────────────────────────────────────\n'));

  // 1. Clean slate
  {
    const spinner = createSpinner('Cleaning up existing containers...').start();
    try {
      await cleanupAll();
      spinner.succeed(chalk.green('Clean slate ready.'));
    } catch (err) {
      spinner.fail(chalk.red('Cleanup failed.'));
      throw err;
    }
  }

  {
    const spinner = createSpinner('Checking host ports...').start();
    try {
      await assertPortsFree([
        hostPort(ANVIL_PORT, portOffset),
        ...BEE_NODES.flatMap((node) => [hostPort(node.apiPort, portOffset), hostPort(node.p2pPort, portOffset)]),
      ]);
      spinner.succeed(chalk.green('Host ports available.'));
    } catch (err) {
      spinner.fail(chalk.red('Host ports unavailable.'));
      throw err;
    }
  }

  try {
    await launch(options);
  } catch (err) {
    const spinner = createSpinner('Removing partially started containers...').start();
    await cleanupAll().then(
      () => spinner.succeed(chalk.green('Partially started containers removed.')),
      (cleanupErr) => spinner.warn(chalk.yellow(`Cleanup after failure failed: ${String(cleanupErr)}`))
    );
    throw err;
  }
}

async function launch(options: StartOptions): Promise<void> {
  const { tag, fresh, blockTime, portOffset } = options;
  const anvilPort = hostPort(ANVIL_PORT, portOffset);
  const anvilUrl = `http://localhost:${anvilPort}`;
  const apiPortOf = (node: NodeConfig) => hostPort(node.apiPort, portOffset);

  // Check for pre-built hub images (master → latest). If all 6 images are
  // available, pull them and skip the build + warmup steps entirely.
  const usePrebuilt = !fresh && await tryPullPrebuiltImages(tag);
  if (usePrebuilt) {
    console.log(chalk.green(`✓ Pre-built images found — quickstart mode.\n`));
  }

  // 2. Pull Anvil image (skipped when using pre-built hub images)
  if (!usePrebuilt) {
    const spinner = createSpinner(`Pulling ${ANVIL_IMAGE}...`).start();
    try {
      await pullImageIfNeeded(ANVIL_IMAGE);
      spinner.succeed(chalk.green(`Image ready: ${ANVIL_IMAGE}`));
    } catch (err) {
      spinner.fail(chalk.red(`Failed to pull ${ANVIL_IMAGE}`));
      throw err;
    }
  }

  // 3. Ensure Bee image — skipped when using pre-built hub images
  if (!usePrebuilt) {
    const localImage = `${BEE_LOCAL_IMAGE}:${tag}`;
    if (await beeImageExists(tag)) {
      console.log(chalk.green(`✓ Bee image ready: ${localImage}`));
    } else {
      console.log(chalk.yellow(`Bee image ${localImage} not found — building from source.`));
      console.log(chalk.dim(`  Cloning ${BEE_REPO_URL} at ref "${tag}"...`));
      console.log(chalk.dim(`  This may take several minutes (compiling Go).\n`));
      try {
        await buildBeeImage(tag);
        console.log(chalk.green(`\n✓ Bee image built: ${localImage}`));
      } catch (err) {
        console.log(chalk.red(`\nFailed to build Bee image.`));
        throw err;
      }
    }
    console.log();
  }

  // 4. Create Docker network
  {
    const spinner = createSpinner('Creating Docker network...').start();
    try {
      await createNetwork();
      spinner.succeed(chalk.green('Docker network ready.'));
    } catch (err) {
      spinner.fail(chalk.red('Failed to create Docker network.'));
      throw err;
    }
  }

  // 5. Start Anvil
  {
    const spinner = createSpinner('Starting Anvil blockchain...').start();
    console.log(chalk.dim(`\n  Block time: ${blockTime ?? 'default (1)'} seconds\n`));
    try {
      await startAnvil(portOffset, blockTime, usePrebuilt ? hubImageName(ANVIL_CONTAINER, tag) : undefined);
      spinner.text = 'Waiting for Anvil RPC to be ready...';
      await waitForHttp(anvilUrl, 60_000);
      spinner.succeed(chalk.green(`Anvil running on port ${anvilPort}.`));
    } catch (err) {
      spinner.fail(chalk.red('Failed to start Anvil.'));
      throw err;
    }
  }

  // 6. Deploy contracts + fund wallets, or restore from snapshot
  let addresses: ContractAddresses;
  let restoredState = false;

  if (usePrebuilt) {
    const spinner = createSpinner('Restoring Anvil state from pre-built image...').start();
    try {
      addresses = await restoreAnvilState(anvilPort);
      restoredState = true;
      spinner.succeed(chalk.green('Anvil state restored from pre-built image.'));
    } catch (err) {
      spinner.fail(chalk.red('Failed to read contract addresses from pre-built image.'));
      throw err;
    }
  } else {
  const useSnapshot = !fresh && hasSnapshot();

  if (useSnapshot) {
    const spinner = createSpinner('Loading Anvil state from snapshot...').start();
    try {
      addresses = await applySnapshot(anvilPort);
      restoredState = true;
      spinner.succeed(chalk.green('Anvil state loaded from snapshot (contracts + funded wallets restored).'));
    } catch (err) {
      spinner.fail(chalk.red('Failed to load snapshot.'));
      throw err;
    }
  } else {
    if (fresh) {
      console.log(chalk.dim('  --fresh: skipping snapshot, deploying from scratch.\n'));
    }

    // 5a. Deploy contracts
    {
      const spinner = createSpinner('Deploying smart contracts...').start();
      try {
        const provider = new ethers.JsonRpcProvider(anvilUrl);
        addresses = await deployContracts(provider);
        spinner.succeed(chalk.green('Smart contracts deployed.'));
        console.log(chalk.dim('  BZZ Token:      ') + chalk.white(addresses.bzzToken));
        console.log(chalk.dim('  PostageStamp:   ') + chalk.white(addresses.postageStamp));
        console.log(chalk.dim('  PriceOracle:    ') + chalk.white(addresses.priceOracle));
        console.log(chalk.dim('  StakeRegistry:  ') + chalk.white(addresses.stakeRegistry));
        console.log(chalk.dim('  Redistribution: ') + chalk.white(addresses.redistribution));
        console.log(chalk.dim('  SwapFactory:    ') + chalk.white(addresses.swapFactory));
        console.log(chalk.dim('  SwapPriceOracle:') + chalk.white(addresses.swapPriceOracle));
        console.log();
      } catch (err) {
        spinner.fail(chalk.red('Contract deployment failed.'));
        throw err;
      }
    }

    // 5b. Fund Bee wallets
    {
      const spinner = createSpinner('Funding Bee node wallets...').start();
      try {
        const provider = new ethers.JsonRpcProvider(anvilUrl);
        await fundNodes(provider, addresses.bzzToken);
        spinner.succeed(chalk.green('Bee wallets funded (1 ETH + 100 BZZ each).'));
      } catch (err) {
        spinner.fail(chalk.red('Failed to fund Bee wallets.'));
        throw err;
      }
    }

    // 5c. Save snapshot for future fast starts
    {
      const spinner = createSpinner('Saving Anvil state snapshot...').start();
      try {
        await saveSnapshot(addresses, anvilPort);
        spinner.succeed(chalk.green('Anvil state snapshot saved — future starts will load instantly.'));
      } catch (err) {
        // Non-fatal: snapshot saving is best-effort
        spinner.warn(chalk.yellow(`Snapshot save failed (non-fatal): ${String(err)}`));
      }
    }
  }
  } // end else (not usePrebuilt)

  // 6b. A restored chain carries the timestamps it was dumped with, and recent Anvil
  // builds keep mining on that old timeline. Bee rejects a chain head older than a
  // minute and blocks at startup, so pull the clock back to wall time before any node
  // starts. Freshly deployed chains are already current.
  if (restoredState) {
    const spinner = createSpinner('Re-anchoring chain clock to wall clock...').start();
    try {
      const { driftBefore, driftAfter } = await resyncChainClock(anvilPort);
      spinner.succeed(
        chalk.green(
          `Chain clock re-anchored (head was ${driftBefore}s behind, now ${driftAfter}s).`
        )
      );
    } catch (err) {
      spinner.fail(chalk.red('Failed to re-anchor chain clock.'));
      throw err;
    }
  }

  // 7. Generate keystore files. Skipped in prebuilt mode — the committed images
  // already contain swarm.key / libp2p_v2.key / pss.key for each node.
  const keystoreMap = new Map<number, string | undefined>();
  if (!usePrebuilt) {
    const spinner = createSpinner('Generating keystore files...').start();
    try {
      const results = await generateAllKeystores(BEE_NODES);
      for (const { node, keystoreDir } of results) {
        keystoreMap.set(node.index, keystoreDir);
      }
      spinner.succeed(chalk.green('Keystore files generated.'));
    } catch (err) {
      spinner.fail(chalk.red('Failed to generate keystore files.'));
      throw err;
    }
  }

  // 8. Start queen node (bee-0) — wait for API only, not warmup yet.
  // Warmup requires peer events; the queen has no peers until workers connect.
  const queen = BEE_NODES[0];
  {
    const spinner = createSpinner(`Starting queen node (${queen.name})...`).start();
    try {
      await startBeeNodeWithTag(queen, portOffset, addresses, keystoreMap.get(0), tag, undefined, blockTime, usePrebuilt ? hubImageName(queen.name, tag) : undefined);
      spinner.text = `Waiting for queen API at port ${apiPortOf(queen)}...`;
      await waitForContainerHttp(queen.name, `http://localhost:${apiPortOf(queen)}/health`, 120_000);
      spinner.succeed(chalk.green(`Queen node API ready on port ${apiPortOf(queen)}.`));
    } catch (err) {
      spinner.fail(chalk.red(`Failed to start queen node.`));
      throw err;
    }
  }

  // 9. Get queen bootnode address
  let queenBootnode: string;
  {
    const spinner = createSpinner('Fetching queen bootnode address...').start();
    try {
      queenBootnode = await getQueenBootnodeAddr(apiPortOf(queen));
      spinner.succeed(chalk.green(`Queen bootnode: ${queenBootnode}`));
    } catch (err) {
      spinner.fail(chalk.red('Failed to get queen bootnode address.'));
      throw err;
    }
  }

  // 10. Start all worker nodes in parallel and wait for each API to respond.
  const workers = BEE_NODES.slice(1);
  {
    const spinner = createSpinner('Starting worker nodes...').start();
    try {
      await Promise.all(workers.map(async (node) => {
        await startBeeNodeWithTag(node, portOffset, addresses, keystoreMap.get(node.index), tag, queenBootnode, blockTime, usePrebuilt ? hubImageName(node.name, tag) : undefined);
        await waitForContainerHttp(node.name, `http://localhost:${apiPortOf(node)}/health`, 120_000);
        spinner.info(chalk.green(`${node.name} API ready on port ${apiPortOf(node)}.`));
        spinner.start('Starting worker nodes...');
      }));
      spinner.succeed(chalk.green('All worker nodes ready.'));
    } catch (err) {
      spinner.fail(chalk.red('A worker node failed to start.'));
      throw err;
    }
  }

  // 11. Wait for all nodes to finish warming up now that workers are peered with the queen.
  // The stabilization detector needs at least one peer event to start its timer; that only
  // happens after workers connect, so we defer this check until all containers are up.
  {
    const spinner = createSpinner('Waiting for all nodes to finish warming up...').start();
    try {
      await Promise.all(
        BEE_NODES.map((node) => waitForBeeReady(node.name, apiPortOf(node), 120_000))
      );
      spinner.succeed(chalk.green('All nodes warmed up.'));
    } catch (err) {
      spinner.fail(chalk.red('A node failed to finish warming up.'));
      throw err;
    }
  }

  // 11b. Force a full peer mesh. isWarmingUp flips as soon as each worker
  // connects to the queen, but worker↔worker links come from hive gossip whose
  // cycle is occasionally >2 min on CI. Calling /connect explicitly removes
  // that race so traffic generation and reserve sampling see all peers
  // immediately.
  {
    const spinner = createSpinner('Forming peer mesh...').start();
    try {
      await formPeerMesh(BEE_NODES.map((node) => ({ apiPort: apiPortOf(node) })));
      spinner.succeed(chalk.green('Peer mesh formed.'));
    } catch (err) {
      spinner.fail(chalk.red('Failed to form peer mesh.'));
      throw err;
    }
  }

  // 12. Ensure reserve sampler is ready
  let burstEnd: number;
  if (usePrebuilt) {

    // After state restore, Bee nodes need to complete a full redistribution round
    // to re-establish consensus_time before the reserve sampler becomes usable.
    // Mine well past one round and poll rchash directly — a fixed sleep is too
    // fragile because reserve indexing time varies with CI machine load.
    {
      const spinner = createSpinner('Advancing chain and waiting for reserve sampler...').start();
      try {
        burstEnd = await mineRedistributionRound(anvilPort);
        await waitForRchashReady(apiPortOf(queen), 180_000);
        spinner.succeed(chalk.green('Reserve sampler ready.'));
      } catch (err) {
        spinner.fail(chalk.red('Reserve sampler did not become ready.'));
        throw err;
      }
    }
  } else {
    // Buy a batch and start uploading until Node 2 has at least 1 cheque
    const spinner = createSpinner(`Ensuring Node 2 has at least 1 claimable cheque...`).start();
    try {
      await generateTraffic(portOffset);
      spinner.succeed(chalk.green(`Worker Node 2 has at least 1 cheque.`));
    } catch (err) {
      spinner.fail(chalk.red('Failed to generate traffic and cheques.'));
      throw err;
    }

    // Uploaded chunks are rejected as "too new" by the reserve sampler until the next
    // redistribution round's reveal phase sets a later consensus timestamp. Mine past
    // one full round (152 blocks), then wait for Bee nodes to process the new blocks
    // (Bee polls the chain every 5 seconds).
    {
      const spinner = createSpinner('Advancing chain past redistribution round for chunk eligibility...').start();
      try {
        burstEnd = await mineRedistributionRound(anvilPort);
        await new Promise((r) => setTimeout(r, 25_000)); // five Bee polling cycles
        spinner.succeed(chalk.green('Chunks eligible for reserve sampling.'));
      } catch (err) {
        spinner.fail(chalk.red('Failed to advance chain.'));
        throw err;
      }
    }
  }

  // 12b. Make sure no node has synced past the real chain head before handing the stack over.
  {
    const spinner = createSpinner('Waiting for nodes to catch up with the chain...').start();
    try {
      await waitForListenersPastBurst(
        anvilPort,
        BEE_NODES.map((node) => ({ name: node.name, apiPort: apiPortOf(node) })),
        burstEnd,
        120_000
      );
      spinner.succeed(chalk.green('All nodes in sync with the chain.'));
    } catch (err) {
      spinner.fail(chalk.red('Nodes did not settle on the chain head.'));
      throw err;
    }
  }

  // 13. Summary table
  printSummary(addresses, tag, portOffset);
}

function printSummary(addresses: ContractAddresses, tag: string, portOffset: number): void {
  console.log('\n' + chalk.bold.cyan('════════════════════════════════════════'));
  console.log(chalk.bold.cyan('  bee-factory Stack is Running'));
  console.log(chalk.bold.cyan('════════════════════════════════════════'));
  console.log();

  console.log(chalk.bold('Bee Nodes:'));
  console.log(chalk.dim('  Image: ') + chalk.white(`${BEE_LOCAL_IMAGE}:${tag}`));
  console.log();

  const rows = [
    ['Node', 'API Port', 'P2P Port'],
    ['────────────────', '────────', '────────'],
    ...BEE_NODES.map((n) => [
      n.name,
      String(hostPort(n.apiPort, portOffset)),
      String(hostPort(n.p2pPort, portOffset)),
    ]),
  ];

  for (const row of rows) {
    console.log(
      '  ' +
      chalk.yellow(row[0].padEnd(20)) +
      chalk.white(row[1].padEnd(12)) +
      chalk.white(row[2])
    );
  }

  console.log();
  console.log(chalk.bold('Anvil RPC:') + '  ' + chalk.white(`http://localhost:${hostPort(ANVIL_PORT, portOffset)}`));
  console.log(chalk.bold('Chain ID: ') + '  ' + chalk.white('1337'));
  console.log();
  console.log(chalk.bold('Smart Contracts:'));
  console.log('  ' + chalk.dim('BZZ Token:       ') + chalk.white(addresses.bzzToken));
  console.log('  ' + chalk.dim('PostageStamp:    ') + chalk.white(addresses.postageStamp));
  console.log('  ' + chalk.dim('PriceOracle:     ') + chalk.white(addresses.priceOracle));
  console.log('  ' + chalk.dim('StakeRegistry:   ') + chalk.white(addresses.stakeRegistry));
  console.log('  ' + chalk.dim('Redistribution:  ') + chalk.white(addresses.redistribution));
  console.log('  ' + chalk.dim('SwapFactory:     ') + chalk.white(addresses.swapFactory));
  console.log('  ' + chalk.dim('SwapPriceOracle: ') + chalk.white(addresses.swapPriceOracle));
  console.log();
  console.log(chalk.bold('Node Wallets:'));
  console.log(chalk.dim('  (Foundry test keys — never use in production)'));
  console.log();

  for (const node of BEE_NODES) {
    const address = new ethers.Wallet(node.privateKey).address;
    const role = node.index === 0 ? 'queen' : `worker ${node.index}`;
    console.log('  ' + chalk.yellow(`${node.name}`) + chalk.dim(` (${role})`));
    console.log('    ' + chalk.dim('Address:     ') + chalk.white(address));
    console.log('    ' + chalk.dim('Private Key: ') + chalk.dim(node.privateKey));
    console.log();
  }

  console.log();
  console.log(chalk.dim('Run ') + chalk.bold('bee-factory stop') + chalk.dim(' to tear everything down.'));
  console.log();
}
