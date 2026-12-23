# Changelog

## [1.3.0](https://github.com/ethersphere/bee-factory/compare/bee-factory-v1.2.0...bee-factory-v1.3.0) (2026-12-23)


### Features

* add port offset for running next to an existing Bee node ([#331](https://github.com/ethersphere/bee-factory/issues/331)) ([8ddfd11](https://github.com/ethersphere/bee-factory/commit/8ddfd11eb12996f0da0815222f406c82fa339a4f))

## [1.2.0](https://github.com/ethersphere/bee-factory/compare/bee-factory-v1.1.2...bee-factory-v1.2.0) (2026-12-10)


### Features

* change node type flag ([#333](https://github.com/ethersphere/bee-factory/issues/333)) ([3f86d7e](https://github.com/ethersphere/bee-factory/commit/3f86d7e6c9de7f87092785d130ab895214e07f85))


### Bug Fixes

* mine redistribution burst at a single timestamp ([#336](https://github.com/ethersphere/bee-factory/issues/336)) ([22c54ee](https://github.com/ethersphere/bee-factory/commit/22c54ee9eddba9757fa1e204ae73e4e3291b14c0))
* wait for nodes to settle after mining a redistribution round ([#332](https://github.com/ethersphere/bee-factory/issues/332)) ([c4950a5](https://github.com/ethersphere/bee-factory/commit/c4950a58b4224f26f910b89da779fe865aa58013))

## [1.1.2](https://github.com/ethersphere/bee-factory/compare/bee-factory-v1.1.1...bee-factory-v1.1.2) (2026-08-26)


### Bug Fixes

* resync clock ([#319](https://github.com/ethersphere/bee-factory/issues/319)) ([ab1a14d](https://github.com/ethersphere/bee-factory/commit/ab1a14d9c536641b5494f5433c13c52f68979d37))

## [1.1.1](https://github.com/ethersphere/bee-factory/compare/bee-factory-v1.1.0...bee-factory-v1.1.1) (2026-06-22)


### Bug Fixes

* support new flags with backward compatibility ([#315](https://github.com/ethersphere/bee-factory/issues/315)) ([97e404d](https://github.com/ethersphere/bee-factory/commit/97e404dc992d78006fb1626d452b0cbdeb0e2337))

## [1.1.0](https://github.com/ethersphere/bee-factory/compare/bee-factory-v1.0.1...bee-factory-v1.1.0) (2026-06-10)


### Features

* cache Docker images for certain tags ([#309](https://github.com/ethersphere/bee-factory/issues/309)) ([048050b](https://github.com/ethersphere/bee-factory/commit/048050b603d02bf8054f4c66f117aaa68b50c0d7))
* print node wallet private keys and addresses ([#304](https://github.com/ethersphere/bee-factory/issues/304)) ([fbabc6f](https://github.com/ethersphere/bee-factory/commit/fbabc6f589f52e090ed7336602764e3386b98638))


### Bug Fixes

* cheque generation sometimes gets stuck ([#307](https://github.com/ethersphere/bee-factory/issues/307)) ([3b10197](https://github.com/ethersphere/bee-factory/commit/3b10197c2ef55328df874ca04300621cc2f6410f))
* force full peer mesh after warmup ([#311](https://github.com/ethersphere/bee-factory/issues/311)) ([5677d08](https://github.com/ethersphere/bee-factory/commit/5677d08e69df82d45664d9b2d2c1bd63d7950596))
* update node ports ([#312](https://github.com/ethersphere/bee-factory/issues/312)) ([2ff43e1](https://github.com/ethersphere/bee-factory/commit/2ff43e1456bc216bd3a98673981566feb39d0489))

## [1.0.1](https://github.com/ethersphere/bee-factory/compare/bee-factory-v1.0.0...bee-factory-v1.0.1) (2026-05-20)


### Bug Fixes

* trigger publish ([#298](https://github.com/ethersphere/bee-factory/issues/298)) ([03d96e7](https://github.com/ethersphere/bee-factory/commit/03d96e79a1742cfd8e45aaa95f7634b04e527283))

## [1.0.0](https://github.com/ethersphere/bee-factory/compare/bee-factory-v0.5.2...bee-factory-v1.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* rewrite project ([#268](https://github.com/ethersphere/bee-factory/issues/268))

### Features

* 0.6.0 Bee ([#4](https://github.com/ethersphere/bee-factory/issues/4)) ([9e36613](https://github.com/ethersphere/bee-factory/commit/9e366130b81cb41fd3fcd2d7d3e09759777c15ec))
* add withdrawal addresses whitelist ([#288](https://github.com/ethersphere/bee-factory/issues/288)) ([e209cb3](https://github.com/ethersphere/bee-factory/commit/e209cb3348fa4cc06a70261f47ef27df325f01ba))
* adding docker meta label for required blockchain image ([#88](https://github.com/ethersphere/bee-factory/issues/88)) ([51f37f4](https://github.com/ethersphere/bee-factory/commit/51f37f402f692c977530698ead8046d977ae4649))
* allow version with commit hash ([9c99180](https://github.com/ethersphere/bee-factory/commit/9c99180aacc94a7e9fa0116812686766a29c0096))
* api versions support ([#72](https://github.com/ethersphere/bee-factory/issues/72)) ([9ac5b11](https://github.com/ethersphere/bee-factory/commit/9ac5b11421982474e1fe0c23751f296b0f7113ee))
* bee 1.0.0 ([#41](https://github.com/ethersphere/bee-factory/issues/41)) ([b8e451e](https://github.com/ethersphere/bee-factory/commit/b8e451e57e7b095059aec0e51fca56ce377a4249))
* bee 1.1.0 ([#52](https://github.com/ethersphere/bee-factory/issues/52)) ([84e7925](https://github.com/ethersphere/bee-factory/commit/84e7925165fa3befa215151752696a93b59a0700))
* change BEE_VERSION to 1.2.0 ([#55](https://github.com/ethersphere/bee-factory/issues/55)) ([568f174](https://github.com/ethersphere/bee-factory/commit/568f17465ca64ff850a0a6a7de7d7ba7f5405b1f))
* configurable hostname to which blockchain and bee nodes are bound ([#53](https://github.com/ethersphere/bee-factory/issues/53)) ([8151b55](https://github.com/ethersphere/bee-factory/commit/8151b5597eaf79f3013d1f3bda841d4e7a7daf4b))
* create docker network on environment.sh run ([9a34ba2](https://github.com/ethersphere/bee-factory/commit/9a34ba2ff9056b964580fd63fcb00e0b043f9b80))
* docker image builds ([#2](https://github.com/ethersphere/bee-factory/issues/2)) ([0bce2ed](https://github.com/ethersphere/bee-factory/commit/0bce2ed4859468bd7e9180e9eb80488245bfa92f))
* external configuration ([#89](https://github.com/ethersphere/bee-factory/issues/89)) ([ddd764e](https://github.com/ethersphere/bee-factory/commit/ddd764e668f5f34b3aab02611e2a98e6f9e2f701))
* generate traffic ([#286](https://github.com/ethersphere/bee-factory/issues/286)) ([9f3d3ad](https://github.com/ethersphere/bee-factory/commit/9f3d3adfbaf1d6f3bf8d647b18de03be75f1d62f))
* image generation improvements ([#87](https://github.com/ethersphere/bee-factory/issues/87)) ([365f77c](https://github.com/ethersphere/bee-factory/commit/365f77c1abfe15e9465574955652b02438e5641c))
* increased nodes funding ([#221](https://github.com/ethersphere/bee-factory/issues/221)) ([86e8649](https://github.com/ethersphere/bee-factory/commit/86e86491d460536015425be5f5a91d06e19db694))
* init ([#1](https://github.com/ethersphere/bee-factory/issues/1)) ([d38a255](https://github.com/ethersphere/bee-factory/commit/d38a2551a84cae433eb73a674c8f3e2c05989977))
* latest builds ([#150](https://github.com/ethersphere/bee-factory/issues/150)) ([2ef924d](https://github.com/ethersphere/bee-factory/commit/2ef924d615cfc1a612cb9167a28037918114597e))
* let's roll ([8bf781f](https://github.com/ethersphere/bee-factory/commit/8bf781f84af9eca0790fb60d9bd81f1d4e6fa89e))
* multiarch builds ([#99](https://github.com/ethersphere/bee-factory/issues/99)) ([927405b](https://github.com/ethersphere/bee-factory/commit/927405bab3cafd79b5b8f53039c49478a0aad01f))
* parametric traffic gen ([#35](https://github.com/ethersphere/bee-factory/issues/35)) ([e163745](https://github.com/ethersphere/bee-factory/commit/e16374583991930937bfd025678e1ca2e6c657b7))
* queen image has postage stamp bought ([#220](https://github.com/ethersphere/bee-factory/issues/220)) ([ffbfaa2](https://github.com/ethersphere/bee-factory/commit/ffbfaa2cfa4dc57dd7bc4d1c09debabf450a0d86))
* queen waits for worker connections ([#12](https://github.com/ethersphere/bee-factory/issues/12)) ([2feb3b3](https://github.com/ethersphere/bee-factory/commit/2feb3b35a7b3122715556752c46cddde410f89a1))
* restricted api support ([#69](https://github.com/ethersphere/bee-factory/issues/69)) ([03e8694](https://github.com/ethersphere/bee-factory/commit/03e8694d4c3b33b0da8c1486318154fec8b89de4))
* rewrite project ([#268](https://github.com/ethersphere/bee-factory/issues/268)) ([c842714](https://github.com/ethersphere/bee-factory/commit/c8427142b410d292b224b9f2b41adbad761fdabe))
* separate blockchain versioning ([#3](https://github.com/ethersphere/bee-factory/issues/3)) ([9d9afbf](https://github.com/ethersphere/bee-factory/commit/9d9afbfe25ff4765373114a73dd5081d5105bad4))
* set default block time to 1s and make it configurable ([#283](https://github.com/ethersphere/bee-factory/issues/283)) ([75363d9](https://github.com/ethersphere/bee-factory/commit/75363d9d62dd5de278335f6a1d7876172afa66c4))
* specify workers count ([#111](https://github.com/ethersphere/bee-factory/issues/111)) ([81ed316](https://github.com/ethersphere/bee-factory/commit/81ed316b38f3fb44a1ba5f02b11c01c1f8c2f078))
* supported bee version check ([#223](https://github.com/ethersphere/bee-factory/issues/223)) ([4b02910](https://github.com/ethersphere/bee-factory/commit/4b029108efa70314656e05b10220adf7f0b3958b))
* tag with commit hash ([#10](https://github.com/ethersphere/bee-factory/issues/10)) ([73595f8](https://github.com/ethersphere/bee-factory/commit/73595f86d0cd105967cd8daa38593670778f41c1))
* timeout on infinite loops ([#18](https://github.com/ethersphere/bee-factory/issues/18)) ([fcb873e](https://github.com/ethersphere/bee-factory/commit/fcb873ee5cfdd26c9463badb2b1d256dadaf8989))
* traffic gen ([#21](https://github.com/ethersphere/bee-factory/issues/21)) ([e61f2cb](https://github.com/ethersphere/bee-factory/commit/e61f2cb8a1fd3668b8f8e543b3c1052209e997da))
* ts cli orchestrator ([#81](https://github.com/ethersphere/bee-factory/issues/81)) ([360f3e0](https://github.com/ethersphere/bee-factory/commit/360f3e07c275cf187a85f351396900847195c63f))
* update blockchain image and contracts addresses are in labels ([#214](https://github.com/ethersphere/bee-factory/issues/214)) ([a7eb6c6](https://github.com/ethersphere/bee-factory/commit/a7eb6c6d05d35dd44f08e7c3641cf3721a5d9d28))


### Bug Fixes

* add blockchain image push to the publish script ([6aa40f0](https://github.com/ethersphere/bee-factory/commit/6aa40f09f000be53d4ee3ef35349fd18316bf5db))
* add ethersphere organization to package name ([#280](https://github.com/ethersphere/bee-factory/issues/280)) ([6362755](https://github.com/ethersphere/bee-factory/commit/6362755da63a934f568c4b6fa3543332ecc13bdb))
* add full bee version with commit for bee-js update ([#104](https://github.com/ethersphere/bee-factory/issues/104)) ([b11aab3](https://github.com/ethersphere/bee-factory/commit/b11aab3d3cf954b78405d64b8b5d929780948995))
* add postage contract start block ([#235](https://github.com/ethersphere/bee-factory/issues/235)) ([0fa8acf](https://github.com/ethersphere/bee-factory/commit/0fa8acfd1bb74a655fcb7a03e5a8605f6b7c0b75))
* add tag to the docker image ls in docker push script ([e15c7ea](https://github.com/ethersphere/bee-factory/commit/e15c7eabcac49f324c1332a7d6c53dfe61644942))
* allow multiple digits versions ([#233](https://github.com/ethersphere/bee-factory/issues/233)) ([4058525](https://github.com/ethersphere/bee-factory/commit/4058525ab6ca0168d036691676302dc0bc3f0702))
* bee 1.6.0 requires mainnet false ([#110](https://github.com/ethersphere/bee-factory/issues/110)) ([00a6f38](https://github.com/ethersphere/bee-factory/commit/00a6f38585a387a96c116a1a9bd9d2aae0f2ffb9))
* ci double quotes at if statement ([ba9ab71](https://github.com/ethersphere/bee-factory/commit/ba9ab717ed2e8f803c45e4c51956e7fef71a9d42))
* commit removing regex honors rc suffix ([#98](https://github.com/ethersphere/bee-factory/issues/98)) ([e146b84](https://github.com/ethersphere/bee-factory/commit/e146b8406b4b4f1fb25cd6b5c4320fb60785585b))
* correct bin endpoint ([9520830](https://github.com/ethersphere/bee-factory/commit/952083001d3b1f858fd5102ba06a7121661bb15e))
* dont use promise fs namespace for node12 support ([#97](https://github.com/ethersphere/bee-factory/issues/97)) ([bef03ca](https://github.com/ethersphere/bee-factory/commit/bef03cabc86716917c4b7d0047e7a96c47324058))
* handling comman in underlay address array ([#13](https://github.com/ethersphere/bee-factory/issues/13)) ([1719ebd](https://github.com/ethersphere/bee-factory/commit/1719ebda946e645c6da517d6448107ea41d97522))
* invalid mode and gas block limit ([#217](https://github.com/ethersphere/bee-factory/issues/217)) ([b8f3039](https://github.com/ethersphere/bee-factory/commit/b8f30398a425be75113056830ff6f4fb787c996b))
* node 18 fetch support ([#117](https://github.com/ethersphere/bee-factory/issues/117)) ([4fa6467](https://github.com/ethersphere/bee-factory/commit/4fa64673507831e73e949cf4ad8fc3c93ed09f82))
* proper error handling when conf does not exists ([#106](https://github.com/ethersphere/bee-factory/issues/106)) ([c1a1d3a](https://github.com/ethersphere/bee-factory/commit/c1a1d3a885aa14adf89405d8b737272678e4e814))
* pull bee image on tagged version image build ([0c35926](https://github.com/ethersphere/bee-factory/commit/0c359264c686e12bdcd2331b14f2b63f0e4c16ac))
* pull env variables from .env file in publish-environment.sh ([b3fe994](https://github.com/ethersphere/bee-factory/commit/b3fe994fe07ed92297cc5371be2337f516d57661))
* push docker images by their name instead of the ids ([ccc3b5e](https://github.com/ethersphere/bee-factory/commit/ccc3b5eca6e388964b56ab570ed4b5535cafbed4))
* regex ([1ac6d89](https://github.com/ethersphere/bee-factory/commit/1ac6d89815a29f0b319a7d2c16dbc31dbb554cfd))
* release ([bc63108](https://github.com/ethersphere/bee-factory/commit/bc631084522abee182c1adb62022ed5adabebfc8))
* shebang and bee-js in deps ([b7659fc](https://github.com/ethersphere/bee-factory/commit/b7659fc8b4ebd5967470e7517ab2990086c72a54))
* state generation of docker images ([#216](https://github.com/ethersphere/bee-factory/issues/216)) ([7dc8992](https://github.com/ethersphere/bee-factory/commit/7dc8992df7c92320b7c20c9001b02bd05918d846))
* traffic generation ([#71](https://github.com/ethersphere/bee-factory/issues/71)) ([d22a727](https://github.com/ethersphere/bee-factory/commit/d22a727d2d0d68c511b8f34de2c153b87e6677d9))
* update swap price oracle ([#287](https://github.com/ethersphere/bee-factory/issues/287)) ([348fd30](https://github.com/ethersphere/bee-factory/commit/348fd300d1d3e646b0064ee8eeb415e99bb8c682))
