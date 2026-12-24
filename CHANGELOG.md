# Changelog

## [2.0.6](https://github.com/kunalnagarco/action-cve/compare/v2.0.5...v2.0.6) (2026-12-24)


### Bug Fixes

* patch the vulnerable dependencies bundled into the action ([#245](https://github.com/kunalnagarco/action-cve/issues/245)) ([bc0e880](https://github.com/kunalnagarco/action-cve/commit/bc0e8801fcf4b139c7f1859cf807f300b3cfbea9))

## [2.0.5](https://github.com/kunalnagarco/action-cve/compare/v2.0.4...v2.0.5) (2026-12-22)


### Bug Fixes

* include Slack's reason when it rejects a message ([#242](https://github.com/kunalnagarco/action-cve/issues/242)) ([6835928](https://github.com/kunalnagarco/action-cve/commit/68359288a3d2730566c9502fed3c0b4a12cbb88c)), closes [#241](https://github.com/kunalnagarco/action-cve/issues/241)

## [2.0.4](https://github.com/kunalnagarco/action-cve/compare/v2.0.3...v2.0.4) (2026-12-22)


### Bug Fixes

* include the response body in request errors ([#241](https://github.com/kunalnagarco/action-cve/issues/241)) ([ff1baad](https://github.com/kunalnagarco/action-cve/commit/ff1baad94a245f7382ecc571637af421037776f3))

## [2.0.3](https://github.com/kunalnagarco/action-cve/compare/v2.0.2...v2.0.3) (2026-12-21)


### Bug Fixes

* apply ignore before count and read more than 100 alerts ([#239](https://github.com/kunalnagarco/action-cve/issues/239)) ([915c484](https://github.com/kunalnagarco/action-cve/commit/915c4844ddc2a4dbbea0bb5b1655492ed0695633))
* PagerDuty events leave out the full advisory text, so they stay under PagerDuty's 512 KB limit up to roughly 900 alerts instead of about 85. Incidents still show each alert's package, severity, versions, summary and advisory link.

## [2.0.2](https://github.com/kunalnagarco/action-cve/compare/v2.0.1...v2.0.2) (2026-12-20)


### Bug Fixes

* split long Slack messages so none are rejected ([#238](https://github.com/kunalnagarco/action-cve/issues/238)) ([2f325a0](https://github.com/kunalnagarco/action-cve/commit/2f325a01bdb74b403f7fe9f2cbd277c4a504e267)), closes [#231](https://github.com/kunalnagarco/action-cve/issues/231) [#74](https://github.com/kunalnagarco/action-cve/issues/74) [#137](https://github.com/kunalnagarco/action-cve/issues/137)

## [2.0.1](https://github.com/kunalnagarco/action-cve/compare/v2.0.0...v2.0.1) (2026-12-18)


### Bug Fixes

* stop alerts from being silently dropped ([#231](https://github.com/kunalnagarco/action-cve/issues/231)) ([f9a2819](https://github.com/kunalnagarco/action-cve/commit/f9a281980e70431a0ea1312969e85c47ce70a936)), closes [#187](https://github.com/kunalnagarco/action-cve/issues/187) [#233](https://github.com/kunalnagarco/action-cve/issues/233) [#74](https://github.com/kunalnagarco/action-cve/issues/74) [#137](https://github.com/kunalnagarco/action-cve/issues/137)

## [2.0.0](https://github.com/kunalnagarco/action-cve/compare/v1.17.6...v2.0.0) (2026-12-18)

No changes to the action. This major version was published by mistake from a CI-only commit ([#234](https://github.com/kunalnagarco/action-cve/issues/234)), so there are no breaking changes and nothing to migrate from 1.17.6. Use 2.0.1 or later, which includes bug fixes.

## [1.17.6](https://github.com/kunalnagarco/action-cve/compare/v1.17.5...v1.17.6) (2026-11-08)


### Bug Fixes

* **deps:** update dependency nodemailer to v10 [security] ([#230](https://github.com/kunalnagarco/action-cve/issues/230)) ([bbc86e8](https://github.com/kunalnagarco/action-cve/commit/bbc86e86c411262f9ec1f93e2d62d1d28400592a))

## [1.17.5](https://github.com/kunalnagarco/action-cve/compare/v1.17.4...v1.17.5) (2026-09-10)


### Bug Fixes

* **deps:** update dependency nodemailer to v9.1.1 [security] ([#229](https://github.com/kunalnagarco/action-cve/issues/229)) ([f0feca3](https://github.com/kunalnagarco/action-cve/commit/f0feca3384031ae10d9c9e00341a95e746b57919))

## [1.17.4](https://github.com/kunalnagarco/action-cve/compare/v1.17.3...v1.17.4) (2026-09-10)


### Bug Fixes

* **deps:** update dependency nodemailer to v9.1.0 [security] ([#228](https://github.com/kunalnagarco/action-cve/issues/228)) ([dd1365b](https://github.com/kunalnagarco/action-cve/commit/dd1365bfd5818ba707574062726620089c728670))

## [1.17.3](https://github.com/kunalnagarco/action-cve/compare/v1.17.2...v1.17.3) (2026-07-05)


### Bug Fixes

* **deps:** update dependency adaptivecards to v3.0.6 ([#226](https://github.com/kunalnagarco/action-cve/issues/226)) ([abbd8df](https://github.com/kunalnagarco/action-cve/commit/abbd8df6bdf233033e6e63f7fd5462343a5cc5c2))

## [1.17.2](https://github.com/kunalnagarco/action-cve/compare/v1.17.1...v1.17.2) (2026-06-27)


### Bug Fixes

* **deps:** update dependency @slack/webhook to v7.0.9 ([#225](https://github.com/kunalnagarco/action-cve/issues/225)) ([927dddb](https://github.com/kunalnagarco/action-cve/commit/927dddb70c63caf256d7659e1a94b6cd22dec1c1))
* **deps:** update dependency nodemailer to v9 [security] ([#227](https://github.com/kunalnagarco/action-cve/issues/227)) ([9d63561](https://github.com/kunalnagarco/action-cve/commit/9d63561d233e192d1979c02a840d3d6fae10b43d))

## [1.17.1](https://github.com/kunalnagarco/action-cve/compare/v1.17.0...v1.17.1) (2026-06-01)


### Chores

* **deps:** update dependency @semantic-release/release-notes-generator to v14.1.1 ([227a154](https://github.com/kunalnagarco/action-cve/commit/227a1543782696dd5ed183ec1b5ac3809b1c88a6))

## [1.17.0](https://github.com/kunalnagarco/action-cve/compare/v1.16.0...v1.17.0) (2026-04-14)


### Features

* add ignore input to suppress alerts for specific packages ([#224](https://github.com/kunalnagarco/action-cve/issues/224)) ([573b691](https://github.com/kunalnagarco/action-cve/commit/573b691e5c95d7c0bd52f66b518792de2b595c88)), closes [#195](https://github.com/kunalnagarco/action-cve/issues/195)

## [1.16.0](https://github.com/kunalnagarco/action-cve/compare/v1.15.0...v1.16.0) (2026-04-14)


### Features

* support Zenduty integration key alongside existing API token ([#223](https://github.com/kunalnagarco/action-cve/issues/223)) ([47943b9](https://github.com/kunalnagarco/action-cve/commit/47943b9d2da4e71bed05dbe6c0509caeab90d33d)), closes [#135](https://github.com/kunalnagarco/action-cve/issues/135)

## [1.15.0](https://github.com/kunalnagarco/action-cve/compare/v1.14.27...v1.15.0) (2026-04-14)


### Features

* add AWS SES email transport ([#222](https://github.com/kunalnagarco/action-cve/issues/222)) ([7e2e41c](https://github.com/kunalnagarco/action-cve/commit/7e2e41cf17273149d6341ab60f1610836f43476f)), closes [#101](https://github.com/kunalnagarco/action-cve/issues/101)

## [1.14.27](https://github.com/kunalnagarco/action-cve/compare/v1.14.26...v1.14.27) (2026-04-14)


### Bug Fixes

* **deps:** update dependency nodemailer to v8.0.5 [security] ([#220](https://github.com/kunalnagarco/action-cve/issues/220)) ([a371ada](https://github.com/kunalnagarco/action-cve/commit/a371adad63fa9a7e2265eb7645d1eaea76d46adb))

## [1.14.26](https://github.com/kunalnagarco/action-cve/compare/v1.14.25...v1.14.26) (2026-04-14)


### Bug Fixes

* resolve ESLint errors in test files ([#221](https://github.com/kunalnagarco/action-cve/issues/221)) ([2cdd66c](https://github.com/kunalnagarco/action-cve/commit/2cdd66cf702555b40a31bdfc3abdd8ee0211ed30))

## [1.14.25](https://github.com/kunalnagarco/action-cve/compare/v1.14.24...v1.14.25) (2026-04-07)


### Bug Fixes

* **deps:** update dependency @slack/webhook to v7.0.8 ([#215](https://github.com/kunalnagarco/action-cve/issues/215)) ([ae995ec](https://github.com/kunalnagarco/action-cve/commit/ae995ecd3b7df1bb998a159ecd07c67bbcf2d333))
* **deps:** update dependency nodemailer to v8 [security] ([#218](https://github.com/kunalnagarco/action-cve/issues/218)) ([e1acb74](https://github.com/kunalnagarco/action-cve/commit/e1acb74b7af5ce2a59439ac897e6105dbfbc590f))


### Chores

* **deps:** update dependency swiper to v12 [security] ([#217](https://github.com/kunalnagarco/action-cve/issues/217)) ([346bc2b](https://github.com/kunalnagarco/action-cve/commit/346bc2bd78ba5fa52af32b336cc9d6e5750c9226))
* **deps:** update node.js to v20.20.2 ([#216](https://github.com/kunalnagarco/action-cve/issues/216)) ([dfd5ec5](https://github.com/kunalnagarco/action-cve/commit/dfd5ec53f78227ac886545fd88ef81d262bf43ab))

## [1.14.24](https://github.com/kunalnagarco/action-cve/compare/v1.14.23...v1.14.24) (2026-04-01)


### Chores

* **deps:** update dependency @types/nodemailer to v6.4.23 ([1e1e1b2](https://github.com/kunalnagarco/action-cve/commit/1e1e1b2f510d75914b73642190b26cd3513a281f))

## [1.14.23](https://github.com/kunalnagarco/action-cve/compare/v1.14.22...v1.14.23) (2026-03-01)


### Chores

* **deps:** update dependency @vercel/ncc to v0.38.4 ([b42301c](https://github.com/kunalnagarco/action-cve/commit/b42301c62d764cdbf5e946f9a26e5637dfb7aee0))

## [1.14.22](https://github.com/kunalnagarco/action-cve/compare/v1.14.21...v1.14.22) (2026-01-04)


### Bug Fixes

* **deps:** update dependency @slack/webhook to v7.0.6 ([#213](https://github.com/kunalnagarco/action-cve/issues/213)) ([7729440](https://github.com/kunalnagarco/action-cve/commit/7729440bfb6f9e884bc8dc814c1f2ae769aa35ee))


### Chores

* **deps:** update node.js to v20.19.6 ([#214](https://github.com/kunalnagarco/action-cve/issues/214)) ([fc3d098](https://github.com/kunalnagarco/action-cve/commit/fc3d09822e9f8b988db8ba84c709024586d07ca8))

## [1.14.21](https://github.com/kunalnagarco/action-cve/compare/v1.14.20...v1.14.21) (2026-01-01)


### Chores

* **deps:** update dependency @types/nodemailer to v6.4.21 ([21f618f](https://github.com/kunalnagarco/action-cve/commit/21f618f718375822fa7fbe08f11aa0ff93906ae0))

## [1.14.20](https://github.com/kunalnagarco/action-cve/compare/v1.14.19...v1.14.20) (2025-12-02)


### Bug Fixes

* **deps:** update dependency nodemailer to v7 [security] ([#210](https://github.com/kunalnagarco/action-cve/issues/210)) ([6300a65](https://github.com/kunalnagarco/action-cve/commit/6300a659f76293361ce5eae26a2e6f4837f07c72)), closes [#8203](https://github.com/kunalnagarco/action-cve/issues/8203) [#8203](https://github.com/kunalnagarco/action-cve/issues/8203) [#8203](https://github.com/kunalnagarco/action-cve/issues/8203) [#8203](https://github.com/kunalnagarco/action-cve/issues/8203) [#8203](https://github.com/kunalnagarco/action-cve/issues/8203) [#8203](https://github.com/kunalnagarco/action-cve/issues/8203) [#8203](https://github.com/kunalnagarco/action-cve/issues/8203) [/github.com/nodemailer/nodemailer/blob/master/lib/addressparser/index.js#L90](https://github.com/kunalnagarco//github.com/nodemailer/nodemailer/blob/master/lib/addressparser/index.js/issues/L90)

## [1.14.19](https://github.com/kunalnagarco/action-cve/compare/v1.14.18...v1.14.19) (2025-12-02)


### Chores

* **deps:** update dependency eslint-plugin-jest to v28.14.0 ([#211](https://github.com/kunalnagarco/action-cve/issues/211)) ([4383556](https://github.com/kunalnagarco/action-cve/commit/4383556fabfc0fa3330911fcf67256d62f2a52dd))
* **deps:** update dependency swiper to v11.2.10 ([#212](https://github.com/kunalnagarco/action-cve/issues/212)) ([d7945a3](https://github.com/kunalnagarco/action-cve/commit/d7945a31176a9bf6f79b6006b7d673054424883c))

## [1.14.18](https://github.com/kunalnagarco/action-cve/compare/v1.14.17...v1.14.18) (2025-12-01)


### Chores

* **deps:** update dependency prettier to v3.7.3 ([1edd592](https://github.com/kunalnagarco/action-cve/commit/1edd592144af4ce87db34d1d0a6a74d94feb9a71))

## [1.14.17](https://github.com/kunalnagarco/action-cve/compare/v1.14.16...v1.14.17) (2025-11-03)


### Chores

* **deps:** update dependency eslint-plugin-react to v7.37.5 ([#205](https://github.com/kunalnagarco/action-cve/issues/205)) ([d35c6ca](https://github.com/kunalnagarco/action-cve/commit/d35c6ca18e9a6e4bbcd6844c584adcda9668a526))

## [1.14.16](https://github.com/kunalnagarco/action-cve/compare/v1.14.15...v1.14.16) (2025-11-01)


### Chores

* **deps:** update dependency eslint-config-prettier to v9.1.2 ([5dc00a5](https://github.com/kunalnagarco/action-cve/commit/5dc00a57fc72e47cd2cb2d0ebe6565930dc17717))

## [1.14.15](https://github.com/kunalnagarco/action-cve/compare/v1.14.14...v1.14.15) (2025-08-01)


### Chores

* **deps:** update dependency eslint-plugin-import to v2.32.0 ([92965dc](https://github.com/kunalnagarco/action-cve/commit/92965dca557b62b00811e7d32c5ca2cc936c45f1))

## [1.14.14](https://github.com/kunalnagarco/action-cve/compare/v1.14.13...v1.14.14) (2025-07-09)


### Chores

* **deps:** update dependency eslint-plugin-jsx-a11y to v6.10.2 ([#204](https://github.com/kunalnagarco/action-cve/issues/204)) ([2004da1](https://github.com/kunalnagarco/action-cve/commit/2004da1a90922ac33065bb3db30538eea6143619))

## [1.14.13](https://github.com/kunalnagarco/action-cve/compare/v1.14.12...v1.14.13) (2025-07-01)


### Chores

* **deps:** update dependency lint-staged to v15.5.2 ([54e577b](https://github.com/kunalnagarco/action-cve/commit/54e577bb15df49c0209c32e61186122d5e45cff4))

## [1.14.12](https://github.com/kunalnagarco/action-cve/compare/v1.14.11...v1.14.12) (2025-06-01)


### Bug Fixes

* **deps:** update dependency @actions/github to v6.0.1 ([#203](https://github.com/kunalnagarco/action-cve/issues/203)) ([8332e39](https://github.com/kunalnagarco/action-cve/commit/8332e3940a11cfeca626e74cce20ed19225a03d4))

## [1.14.11](https://github.com/kunalnagarco/action-cve/compare/v1.14.10...v1.14.11) (2025-06-01)


### Chores

* **deps:** update semantic-release monorepo ([7a0dcaf](https://github.com/kunalnagarco/action-cve/commit/7a0dcafaa11610e689df70154f861154009d54c0))

## [1.14.10](https://github.com/kunalnagarco/action-cve/compare/v1.14.9...v1.14.10) (2025-05-30)


### Chores

* **deps:** update dependency eslint-plugin-import to v2.31.0 ([#201](https://github.com/kunalnagarco/action-cve/issues/201)) ([fcd0de3](https://github.com/kunalnagarco/action-cve/commit/fcd0de3af5592347e498706cf3d202a9a779f5bb))
* **deps:** update dependency eslint-plugin-jest to v28.12.0 ([#202](https://github.com/kunalnagarco/action-cve/issues/202)) ([70f2b23](https://github.com/kunalnagarco/action-cve/commit/70f2b232fea6889172f76835088790ca7633e10e))

## [1.14.9](https://github.com/kunalnagarco/action-cve/compare/v1.14.8...v1.14.9) (2025-05-01)


### Chores

* **deps:** update dependency husky to v9.1.7 ([fd1c3ac](https://github.com/kunalnagarco/action-cve/commit/fd1c3ac0bd7cd4d6bf485b295e0bae3aeac1a60b))

## [1.14.8](https://github.com/kunalnagarco/action-cve/compare/v1.14.7...v1.14.8) (2025-04-06)


### Bug Fixes

* **deps:** update dependency @slack/webhook to v7.0.5 ([#199](https://github.com/kunalnagarco/action-cve/issues/199)) ([7f9c093](https://github.com/kunalnagarco/action-cve/commit/7f9c093adafa7538082d96979a21019b529fbd15))
* **deps:** update octokit monorepo ([#200](https://github.com/kunalnagarco/action-cve/issues/200)) ([6cc7116](https://github.com/kunalnagarco/action-cve/commit/6cc7116c753bc9aab51608896e9ccb8b47839dd3))

## [1.14.7](https://github.com/kunalnagarco/action-cve/compare/v1.14.6...v1.14.7) (2025-04-01)


### Chores

* **deps:** update dependency eslint to v8.57.1 ([ac5eea7](https://github.com/kunalnagarco/action-cve/commit/ac5eea7db249d9a94e9e996b307869031ff68e10))

## [1.14.6](https://github.com/kunalnagarco/action-cve/compare/v1.14.5...v1.14.6) (2025-03-02)


### Bug Fixes

* **deps:** update dependency @slack/webhook to v7.0.4 ([#197](https://github.com/kunalnagarco/action-cve/issues/197)) ([3a485c1](https://github.com/kunalnagarco/action-cve/commit/3a485c1abe7d2c63751b813b403fadab1fdf32b1))

## [1.14.5](https://github.com/kunalnagarco/action-cve/compare/v1.14.4...v1.14.5) (2025-03-02)


### Bug Fixes

* **deps:** update dependency adaptivecards to v3.0.5 ([#198](https://github.com/kunalnagarco/action-cve/issues/198)) ([62494ad](https://github.com/kunalnagarco/action-cve/commit/62494ad47cdd5ab39fd5c18bf2cac3c0217204f3))

## [1.14.4](https://github.com/kunalnagarco/action-cve/compare/v1.14.3...v1.14.4) (2025-03-01)


### Chores

* **deps:** update dependency @vercel/ncc to v0.38.3 ([6fdcd6b](https://github.com/kunalnagarco/action-cve/commit/6fdcd6b4ddce546da34a3d7cb7b39c9ea81d2d2a))

## [1.14.3](https://github.com/kunalnagarco/action-cve/compare/v1.14.2...v1.14.3) (2024-12-01)


### Chores

* **deps:** update dependency @types/jest to v29.5.14 ([8b88c59](https://github.com/kunalnagarco/action-cve/commit/8b88c593d661975ef24d1c3e1912aaf0c01991d6))

## [1.14.2](https://github.com/kunalnagarco/action-cve/compare/v1.14.1...v1.14.2) (2024-11-01)


### Chores

* **deps:** lock file maintenance ([f9c1042](https://github.com/kunalnagarco/action-cve/commit/f9c104201341f830e104ecd39ce113d2b5af8017))

## [1.14.1](https://github.com/kunalnagarco/action-cve/compare/v1.14.0...v1.14.1) (2024-08-20)


### Chores

* Upgrade deps ([#191](https://github.com/kunalnagarco/action-cve/issues/191)) ([435c631](https://github.com/kunalnagarco/action-cve/commit/435c6311d7de02f766307ad3a74ae9aa943d7dd4))

## [1.14.0](https://github.com/kunalnagarco/action-cve/compare/v1.13.3...v1.14.0) (2024-08-05)


### Features

* Support Org and Enterprise level alerts ([#190](https://github.com/kunalnagarco/action-cve/issues/190)) ([19e0872](https://github.com/kunalnagarco/action-cve/commit/19e08726bc5e1db9a255a0c64400393bcc5564d0)), closes [#187](https://github.com/kunalnagarco/action-cve/issues/187)

## [1.13.3](https://github.com/kunalnagarco/action-cve/compare/v1.13.2...v1.13.3) (2024-08-04)


### Bug Fixes

* Severity filter not working in case of empty ecosystem value ([#188](https://github.com/kunalnagarco/action-cve/issues/188)) ([f30d072](https://github.com/kunalnagarco/action-cve/commit/f30d072e9955329ce161340bf0e0e7002d44a372)), closes [#186](https://github.com/kunalnagarco/action-cve/issues/186)

## [1.13.2](https://github.com/kunalnagarco/action-cve/compare/v1.13.1...v1.13.2) (2024-06-09)


### Bug Fixes

* **deps:** update dependency adaptivecards to v3.0.4 ([#185](https://github.com/kunalnagarco/action-cve/issues/185)) ([1cf21b7](https://github.com/kunalnagarco/action-cve/commit/1cf21b7c7d81f32fee99131df47b97a4f69f43ff))

## [1.13.1](https://github.com/kunalnagarco/action-cve/compare/v1.13.0...v1.13.1) (2024-06-01)


### Chores

* **deps:** update dependency typescript to v5.4.5 ([2fe1cb3](https://github.com/kunalnagarco/action-cve/commit/2fe1cb356c3d5f7cf6fb61895950552590314e4d))

## [1.13.0](https://github.com/kunalnagarco/action-cve/compare/v1.12.36...v1.13.0) (2024-05-27)


### Features

* Add filter by ecosystem ([#184](https://github.com/kunalnagarco/action-cve/issues/184)) ([41d6d72](https://github.com/kunalnagarco/action-cve/commit/41d6d7251948f353c0dc8749345f41f9e4be13b6))

## [1.12.36](https://github.com/kunalnagarco/action-cve/compare/v1.12.35...v1.12.36) (2024-05-09)


### Chores

* **deps:** update dependency node to v20.13.0 ([#183](https://github.com/kunalnagarco/action-cve/issues/183)) ([ca08972](https://github.com/kunalnagarco/action-cve/commit/ca08972c37ac9e380a5d0f152499a9ae7d426283))

## [1.12.35](https://github.com/kunalnagarco/action-cve/compare/v1.12.34...v1.12.35) (2024-05-01)


### Chores

* **deps:** lock file maintenance ([a3df8b2](https://github.com/kunalnagarco/action-cve/commit/a3df8b2a23747d8564096b3c84598c2517a5db30))

## [1.12.34](https://github.com/kunalnagarco/action-cve/compare/v1.12.33...v1.12.34) (2024-04-11)


### Bug Fixes

* **deps:** update dependency @octokit/types to v13.4.0 ([#180](https://github.com/kunalnagarco/action-cve/issues/180)) ([1ec4f95](https://github.com/kunalnagarco/action-cve/commit/1ec4f95febfcea51e09d6a13f01d077e48285e9a))

## [1.12.33](https://github.com/kunalnagarco/action-cve/compare/v1.12.32...v1.12.33) (2024-04-09)


### Chores

* **deps:** update dependency swiper to v11.1.1 ([1b73ab2](https://github.com/kunalnagarco/action-cve/commit/1b73ab21f0fb67e6a463282eb87d70d6a704a47e))

## [1.12.32](https://github.com/kunalnagarco/action-cve/compare/v1.12.31...v1.12.32) (2024-04-09)


### Chores

* **deps:** update dependency @types/node to v20.12.6 ([4d7b50c](https://github.com/kunalnagarco/action-cve/commit/4d7b50c0e0e68d54c2d9ff6b781cc37ba88f4fe6))

## [1.12.31](https://github.com/kunalnagarco/action-cve/compare/v1.12.30...v1.12.31) (2024-04-09)


### Bug Fixes

* **deps:** update dependency @octokit/types to v13 ([#175](https://github.com/kunalnagarco/action-cve/issues/175)) ([5f5e0b3](https://github.com/kunalnagarco/action-cve/commit/5f5e0b3615e484d632ee146a9d8d29e622992f6e))
* **deps:** update dependency @octokit/types to v13.2.0 ([#177](https://github.com/kunalnagarco/action-cve/issues/177)) ([6e78122](https://github.com/kunalnagarco/action-cve/commit/6e781224f09890ba488daea192e2d6a4e146fe9f))


### Chores

* **deps:** update dependency eslint-plugin-jest to v28 ([#179](https://github.com/kunalnagarco/action-cve/issues/179)) ([b8db80f](https://github.com/kunalnagarco/action-cve/commit/b8db80f9bb9cd4d262bbb2170fe45abb3717c164))
* **deps:** update dependency node to v20.12.1 ([#176](https://github.com/kunalnagarco/action-cve/issues/176)) ([bff1bbf](https://github.com/kunalnagarco/action-cve/commit/bff1bbf61b25ad1af99bd88c42b0cffafcf60af2))

## [1.12.30](https://github.com/kunalnagarco/action-cve/compare/v1.12.29...v1.12.30) (2024-04-08)


### Chores

* **deps:** update typescript-eslint monorepo to v7.6.0 ([299b959](https://github.com/kunalnagarco/action-cve/commit/299b9590163ebfde0aada1991151749370743c08))

## [1.12.29](https://github.com/kunalnagarco/action-cve/compare/v1.12.28...v1.12.29) (2024-04-08)


### Chores

* **deps:** lock file maintenance ([2dbb014](https://github.com/kunalnagarco/action-cve/commit/2dbb014988f470023b2b50e2e30689aebc0b5de0))

## [1.12.28](https://github.com/kunalnagarco/action-cve/compare/v1.12.27...v1.12.28) (2024-04-07)


### Chores

* **deps:** update dependency @semantic-release/github to v10.0.3 ([f8396d7](https://github.com/kunalnagarco/action-cve/commit/f8396d765884a58e8aed924bc5cea466259d76a2))

## [1.12.27](https://github.com/kunalnagarco/action-cve/compare/v1.12.26...v1.12.27) (2024-04-04)


### Chores

* **deps:** update dependency typescript to v5.4.4 ([33b47bd](https://github.com/kunalnagarco/action-cve/commit/33b47bd99840743e64cfe60d4954c411d8601b10))

## [1.12.26](https://github.com/kunalnagarco/action-cve/compare/v1.12.25...v1.12.26) (2024-04-03)


### Chores

* **deps:** update dependency semantic-release to v23.0.7 ([6b33819](https://github.com/kunalnagarco/action-cve/commit/6b338191c919b43f167288c42c4f887edd410545))

## [1.12.25](https://github.com/kunalnagarco/action-cve/compare/v1.12.24...v1.12.25) (2024-04-03)


### Chores

* **deps:** update typescript-eslint monorepo to v7.5.0 ([780e9b4](https://github.com/kunalnagarco/action-cve/commit/780e9b42fa291f46779dc632f4aaa1b928eb74c6))

## [1.12.24](https://github.com/kunalnagarco/action-cve/compare/v1.12.23...v1.12.24) (2024-04-03)


### Chores

* **deps:** update dependency @types/node to v20.12.3 ([13377ba](https://github.com/kunalnagarco/action-cve/commit/13377bab1272619797d2a37dc7a47e7f9ebde50f))

## [1.12.23](https://github.com/kunalnagarco/action-cve/compare/v1.12.22...v1.12.23) (2024-04-02)


### Chores

* **deps:** lock file maintenance ([6432227](https://github.com/kunalnagarco/action-cve/commit/6432227b055fed7226c04a26ce71bfbb0c0268c5))

## [1.12.22](https://github.com/kunalnagarco/action-cve/compare/v1.12.21...v1.12.22) (2024-03-30)


### Chores

* **deps:** update dependency @types/node to v20.12.2 ([90fa44e](https://github.com/kunalnagarco/action-cve/commit/90fa44ec67c7467c779e3892c21dafa675dedae9))

## [1.12.21](https://github.com/kunalnagarco/action-cve/compare/v1.12.20...v1.12.21) (2024-03-30)


### Chores

* **deps:** update dependency sort-package-json to v2.10.0 ([e5a08ce](https://github.com/kunalnagarco/action-cve/commit/e5a08ceaab108bcf332a57a32b4d2bf01af6f278))

## [1.12.20](https://github.com/kunalnagarco/action-cve/compare/v1.12.19...v1.12.20) (2024-03-28)


### Chores

* **deps:** update dependency swiper to v11.1.0 ([ab2552a](https://github.com/kunalnagarco/action-cve/commit/ab2552a9ffb2cc7246308685fb671c67c06e9130))

## [1.12.19](https://github.com/kunalnagarco/action-cve/compare/v1.12.18...v1.12.19) (2024-03-28)


### Chores

* **deps:** update dependency @semantic-release/release-notes-generator to v13 ([#173](https://github.com/kunalnagarco/action-cve/issues/173)) ([5535240](https://github.com/kunalnagarco/action-cve/commit/553524031af0ef1189d14ec82f0cb252dfd0b45a))
* **deps:** update dependency node to v20.12.0 ([#174](https://github.com/kunalnagarco/action-cve/issues/174)) ([b84c9c1](https://github.com/kunalnagarco/action-cve/commit/b84c9c13f053b3c0a3dab4b6161da26b316b35c0))

## [1.12.18](https://github.com/kunalnagarco/action-cve/compare/v1.12.17...v1.12.18) (2024-03-26)


### Chores

* **deps:** update dependency sort-package-json to v2.9.0 ([93c4532](https://github.com/kunalnagarco/action-cve/commit/93c4532b9336083275fe37607c839a44fa41954f))

## [1.12.17](https://github.com/kunalnagarco/action-cve/compare/v1.12.16...v1.12.17) (2024-03-25)


### Chores

* **deps:** update typescript-eslint monorepo to v7.4.0 ([447b692](https://github.com/kunalnagarco/action-cve/commit/447b692b317d366f624485c6a08c8f585a30cdf6))

## [1.12.16](https://github.com/kunalnagarco/action-cve/compare/v1.12.15...v1.12.16) (2024-03-25)


### Chores

* **deps:** lock file maintenance ([d9bc780](https://github.com/kunalnagarco/action-cve/commit/d9bc7800a0cee916c6fde2631d5fcf78758f6f58))

## [1.12.15](https://github.com/kunalnagarco/action-cve/compare/v1.12.14...v1.12.15) (2024-03-24)


### Chores

* **deps:** update dependency semantic-release to v23.0.6 ([ec73f1d](https://github.com/kunalnagarco/action-cve/commit/ec73f1d0eb5ae48e4bc9981f4f058074717468d1))

## [1.12.14](https://github.com/kunalnagarco/action-cve/compare/v1.12.13...v1.12.14) (2024-03-22)


### Bug Fixes

* **deps:** update dependency nodemailer to v6.9.13 ([#172](https://github.com/kunalnagarco/action-cve/issues/172)) ([2bde0f9](https://github.com/kunalnagarco/action-cve/commit/2bde0f95cd68f001eeac7251d89ec721f71e28ed))

## [1.12.13](https://github.com/kunalnagarco/action-cve/compare/v1.12.12...v1.12.13) (2024-03-20)


### Chores

* **deps:** update dependency typescript to v5.4.3 ([d74abac](https://github.com/kunalnagarco/action-cve/commit/d74abac2a7bae06eec3edf7092cfea275f1a1064))

## [1.12.12](https://github.com/kunalnagarco/action-cve/compare/v1.12.11...v1.12.12) (2024-03-20)


### Chores

* **deps:** update dependency @semantic-release/commit-analyzer to v12 ([#171](https://github.com/kunalnagarco/action-cve/issues/171)) ([86a47c7](https://github.com/kunalnagarco/action-cve/commit/86a47c7d54a810486ff5fd725dcece4aed2d36d8))

## [1.12.11](https://github.com/kunalnagarco/action-cve/compare/v1.12.10...v1.12.11) (2024-03-19)


### Chores

* **deps:** update dependency @types/node to v20.11.30 ([04771a3](https://github.com/kunalnagarco/action-cve/commit/04771a31c9e5ed6eedf0acb4e492decd06357ee1))

## [1.12.10](https://github.com/kunalnagarco/action-cve/compare/v1.12.9...v1.12.10) (2024-03-19)


### Chores

* **deps:** update typescript-eslint monorepo to v7.3.1 ([41929cc](https://github.com/kunalnagarco/action-cve/commit/41929cc270d214f4bafaca450f252f179bf1667a))

## [1.12.9](https://github.com/kunalnagarco/action-cve/compare/v1.12.8...v1.12.9) (2024-03-19)


### Chores

* **deps:** update dependency @types/node to v20.11.29 ([2361071](https://github.com/kunalnagarco/action-cve/commit/23610719a246804f7abc8f248132de5e55f8e60a))

## [1.12.8](https://github.com/kunalnagarco/action-cve/compare/v1.12.7...v1.12.8) (2024-03-18)


### Chores

* **deps:** update dependency semantic-release to v23.0.5 ([32e0b36](https://github.com/kunalnagarco/action-cve/commit/32e0b3620e5d7ea25ceff7134d18c6b1cff8ecbe))

## [1.12.7](https://github.com/kunalnagarco/action-cve/compare/v1.12.6...v1.12.7) (2024-03-18)


### Chores

* **deps:** lock file maintenance ([c246a4a](https://github.com/kunalnagarco/action-cve/commit/c246a4a2d4e61d3b5932c3d4fe224aac88252a64))

## [1.12.6](https://github.com/kunalnagarco/action-cve/compare/v1.12.5...v1.12.6) (2024-03-17)


### Chores

* **deps:** update dependency @semantic-release/github to v10 ([#170](https://github.com/kunalnagarco/action-cve/issues/170)) ([98a0682](https://github.com/kunalnagarco/action-cve/commit/98a068289967a845e63709cad5eb5e0fb90a4b85))

## [1.12.5](https://github.com/kunalnagarco/action-cve/compare/v1.12.4...v1.12.5) (2024-03-16)


### Chores

* **deps:** update dependency semantic-release to v23.0.4 ([2e7337a](https://github.com/kunalnagarco/action-cve/commit/2e7337ab770002c1dcda4858a98edf5721e22c58))

## [1.12.4](https://github.com/kunalnagarco/action-cve/compare/v1.12.3...v1.12.4) (2024-03-16)


### Chores

* **deps:** update dependency eslint-plugin-react to v7.34.1 ([2d14816](https://github.com/kunalnagarco/action-cve/commit/2d1481692b4deaf05b61a131aa3145ad8cd20173))

## [1.12.3](https://github.com/kunalnagarco/action-cve/compare/v1.12.2...v1.12.3) (2024-03-15)


### Chores

* **deps:** update dependency @types/node to v20.11.28 ([c0c9198](https://github.com/kunalnagarco/action-cve/commit/c0c919814579113fb60d17d342a8b5de015482b4))

## [1.12.2](https://github.com/kunalnagarco/action-cve/compare/v1.12.1...v1.12.2) (2024-03-15)


### Chores

* **deps:** update dependency semantic-release to v23.0.3 ([15ee5e8](https://github.com/kunalnagarco/action-cve/commit/15ee5e8e57cb5c76e38de0086914fce0ee5cf0cf))

## [1.12.1](https://github.com/kunalnagarco/action-cve/compare/v1.12.0...v1.12.1) (2024-03-13)


### Chores

* **deps:** update dependency @types/node to v20.11.27 ([41abc93](https://github.com/kunalnagarco/action-cve/commit/41abc93fd9af5ae6221b1227d0068ae4f758a6f5))

## [1.12.0](https://github.com/kunalnagarco/action-cve/compare/v1.11.0...v1.12.0) (2024-03-13)


### Features

* Upgrade yarn ([#169](https://github.com/kunalnagarco/action-cve/issues/169)) ([5316f4c](https://github.com/kunalnagarco/action-cve/commit/5316f4c070721a0415d96b00ad4bb3550875c56c))

## [1.11.0](https://github.com/kunalnagarco/action-cve/compare/v1.10.15...v1.11.0) (2024-03-12)


### Features

* Fetch alerts with open status only ([#167](https://github.com/kunalnagarco/action-cve/issues/167)) ([ff6dac4](https://github.com/kunalnagarco/action-cve/commit/ff6dac4ffa5f0a2ca2b8f3d66b1c87d0275b7df3))

## [1.10.15](https://github.com/kunalnagarco/action-cve/compare/v1.10.14...v1.10.15) (2024-03-12)


### Chores

* **deps:** update dependency @types/node to v20.11.26 ([f758d13](https://github.com/kunalnagarco/action-cve/commit/f758d13d3db4c612cf0008374019dc14289aafe7))

## [1.10.14](https://github.com/kunalnagarco/action-cve/compare/v1.10.13...v1.10.14) (2024-03-11)


### Chores

* **deps:** update typescript-eslint monorepo to v7.2.0 ([7cb5b47](https://github.com/kunalnagarco/action-cve/commit/7cb5b47ef53743395e859ec7a6b4884fd1e3e7d3))

## [1.10.13](https://github.com/kunalnagarco/action-cve/compare/v1.10.12...v1.10.13) (2024-03-11)


### Bug Fixes

* **deps:** update dependency nodemailer to v6.9.12 ([#168](https://github.com/kunalnagarco/action-cve/issues/168)) ([bfe918c](https://github.com/kunalnagarco/action-cve/commit/bfe918ca2086762de19ff7c54ad4f8269f4bb3e2))


### Chores

* **deps:** update dependency eslint-config-airbnb-typescript to v18 ([#165](https://github.com/kunalnagarco/action-cve/issues/165)) ([44aac56](https://github.com/kunalnagarco/action-cve/commit/44aac56e537c7ffec63cbeac7d9c1e15c564e70d))

## [1.10.12](https://github.com/kunalnagarco/action-cve/compare/v1.10.11...v1.10.12) (2024-03-11)


### Chores

* **deps:** lock file maintenance ([28bfa90](https://github.com/kunalnagarco/action-cve/commit/28bfa90cf254ad5ad36b67d8e845f8dac4510092))

## [1.10.11](https://github.com/kunalnagarco/action-cve/compare/v1.10.10...v1.10.11) (2024-03-07)


### Chores

* **deps:** update dependency typescript to v5.4.2 ([0b6aa9f](https://github.com/kunalnagarco/action-cve/commit/0b6aa9f721d5a98cce0c22c5810454527015894b))

## [1.10.10](https://github.com/kunalnagarco/action-cve/compare/v1.10.9...v1.10.10) (2024-03-06)


### Chores

* **deps:** update dependency @types/node to v20.11.25 ([d59619c](https://github.com/kunalnagarco/action-cve/commit/d59619c6f459336894f5c78e80c9e4e5acdca8af))

## [1.10.9](https://github.com/kunalnagarco/action-cve/compare/v1.10.8...v1.10.9) (2024-03-04)


### Chores

* **deps:** update typescript-eslint monorepo to v7.1.1 ([60ed2d7](https://github.com/kunalnagarco/action-cve/commit/60ed2d7a332f6870f1aa7c20abe20035f3b7baa8))

## [1.10.8](https://github.com/kunalnagarco/action-cve/compare/v1.10.7...v1.10.8) (2024-03-04)


### Chores

* **deps:** update dependency eslint-plugin-react to v7.34.0 ([246929c](https://github.com/kunalnagarco/action-cve/commit/246929c10c3cc808347b4203d3ff32c07662c3c4))

## [1.10.7](https://github.com/kunalnagarco/action-cve/compare/v1.10.6...v1.10.7) (2024-03-04)


### Chores

* **deps:** lock file maintenance ([2a7b2df](https://github.com/kunalnagarco/action-cve/commit/2a7b2dfb0fc12b11ca16f59745302f2e0ca1d23a))

## [1.10.6](https://github.com/kunalnagarco/action-cve/compare/v1.10.5...v1.10.6) (2024-03-01)


### Bug Fixes

* **deps:** update dependency nodemailer to v6.9.11 ([#164](https://github.com/kunalnagarco/action-cve/issues/164)) ([ca5ff3b](https://github.com/kunalnagarco/action-cve/commit/ca5ff3b587238f11ffee8629d51187b064e73973))

## [1.10.5](https://github.com/kunalnagarco/action-cve/compare/v1.10.4...v1.10.5) (2024-02-29)


### Chores

* **deps:** update dependency @types/node to v20.11.24 ([d568b68](https://github.com/kunalnagarco/action-cve/commit/d568b68968e3b25d6786a42c98d49a4fd729ce4c))

## [1.10.4](https://github.com/kunalnagarco/action-cve/compare/v1.10.3...v1.10.4) (2024-02-28)


### Chores

* **deps:** update dependency @types/node to v20.11.22 ([a277a3c](https://github.com/kunalnagarco/action-cve/commit/a277a3c84f9dc633e347f4bde339a53f9299dadc))

## [1.10.3](https://github.com/kunalnagarco/action-cve/compare/v1.10.2...v1.10.3) (2024-02-28)


### Chores

* **deps:** update dependency @types/node to v20.11.21 ([c737dcd](https://github.com/kunalnagarco/action-cve/commit/c737dcda802d9b89597a2ecf7c6e068d4a8f6e40))

## [1.10.2](https://github.com/kunalnagarco/action-cve/compare/v1.10.1...v1.10.2) (2024-02-27)


### Chores

* **deps:** update dependency swiper to v11.0.7 ([9251552](https://github.com/kunalnagarco/action-cve/commit/925155259a1c317442ff20c4a94667ececf36b75))

## [1.10.1](https://github.com/kunalnagarco/action-cve/compare/v1.10.0...v1.10.1) (2024-02-26)


### Chores

* **deps:** update typescript-eslint monorepo to v7.1.0 ([4dcd5ed](https://github.com/kunalnagarco/action-cve/commit/4dcd5edbe594b3b9dfebafeac7e3d36c7d2d6b54))

## [1.10.0](https://github.com/kunalnagarco/action-cve/compare/v1.9.16...v1.10.0) (2024-02-26)


### Features

* Remove node-fetch ([#163](https://github.com/kunalnagarco/action-cve/issues/163)) ([cedf31f](https://github.com/kunalnagarco/action-cve/commit/cedf31fa22bed3ef1685540987241d6969e96f12))

## [1.9.16](https://github.com/kunalnagarco/action-cve/compare/v1.9.15...v1.9.16) (2024-02-26)


### Chores

* **deps:** lock file maintenance ([2026505](https://github.com/kunalnagarco/action-cve/commit/202650536a2dc78fe605f63b2ba15d72fde4126b))

## [1.9.15](https://github.com/kunalnagarco/action-cve/compare/v1.9.14...v1.9.15) (2024-02-25)


### Bug Fixes

* **deps:** update dependency @actions/github to v6 ([#160](https://github.com/kunalnagarco/action-cve/issues/160)) ([f9da24d](https://github.com/kunalnagarco/action-cve/commit/f9da24d2657c5abd6ed3a766cb87e833440ca445))

## [1.9.14](https://github.com/kunalnagarco/action-cve/compare/v1.9.13...v1.9.14) (2024-02-25)


### Bug Fixes

* **deps:** update dependency @octokit/types to v12.6.0 ([#158](https://github.com/kunalnagarco/action-cve/issues/158)) ([bd70e47](https://github.com/kunalnagarco/action-cve/commit/bd70e4736432fc7d179f79d5aeb16c01c831c195))
* **deps:** update dependency adaptivecards to v3 ([#161](https://github.com/kunalnagarco/action-cve/issues/161)) ([fd576a4](https://github.com/kunalnagarco/action-cve/commit/fd576a4b100d84c123aa52ad82b8850f608d6acf))


### Chores

* **deps:** update dependency @types/jest to v29 ([#159](https://github.com/kunalnagarco/action-cve/issues/159)) ([e857f5d](https://github.com/kunalnagarco/action-cve/commit/e857f5dee7108528ca8a42b6bc8842be4435d99f))

## [1.9.13](https://github.com/kunalnagarco/action-cve/compare/v1.9.12...v1.9.13) (2024-02-25)


### Chores

* **deps:** update dependency sort-package-json to v2.8.0 ([b56021c](https://github.com/kunalnagarco/action-cve/commit/b56021c917f26057c8c8328d14ef10bb79d36f9f))

## [1.9.12](https://github.com/kunalnagarco/action-cve/compare/v1.9.11...v1.9.12) (2024-02-25)


### Chores

* **deps:** update dependency eslint to v8.57.0 ([86aaac2](https://github.com/kunalnagarco/action-cve/commit/86aaac23ff292dfa7c11b39be871db2427c3ebf4))

## [1.9.11](https://github.com/kunalnagarco/action-cve/compare/v1.9.10...v1.9.11) (2024-02-24)


### Chores

* **deps:** update typescript-eslint monorepo to v7.0.2 ([388098a](https://github.com/kunalnagarco/action-cve/commit/388098a49bbc712a026b3b4cff50d58f29197844))

## [1.9.10](https://github.com/kunalnagarco/action-cve/compare/v1.9.9...v1.9.10) (2024-02-24)


### Bug Fixes

* **deps:** update dependency nodemailer to v6.9.10 ([#156](https://github.com/kunalnagarco/action-cve/issues/156)) ([d3e65e1](https://github.com/kunalnagarco/action-cve/commit/d3e65e13a722bb7d196f58425f1692d54521fe5a))


### Chores

* **deps:** update dependency node to v20.11.1 ([#157](https://github.com/kunalnagarco/action-cve/issues/157)) ([8928eb5](https://github.com/kunalnagarco/action-cve/commit/8928eb5c69b05103fdaa5925111be7d82c255382))

## [1.9.9](https://github.com/kunalnagarco/action-cve/compare/v1.9.8...v1.9.9) (2024-02-24)


### Chores

* **deps:** update dependency semantic-release to v23.0.2 ([02bdd65](https://github.com/kunalnagarco/action-cve/commit/02bdd650fbae261c1a252aae52fc1d134b892c00))

## [1.9.8](https://github.com/kunalnagarco/action-cve/compare/v1.9.7...v1.9.8) (2024-02-24)


### Chores

* **deps:** update dependency lint-staged to v15.2.2 ([46c7d83](https://github.com/kunalnagarco/action-cve/commit/46c7d83798d7abfa92ca43f69b37f31f249a08dd))

## [1.9.7](https://github.com/kunalnagarco/action-cve/compare/v1.9.6...v1.9.7) (2024-02-24)


### Chores

* **deps:** update dependency husky to v9.0.11 ([1a3355a](https://github.com/kunalnagarco/action-cve/commit/1a3355a4e75eb210357513122b6c44c98d6341a9))

## [1.9.6](https://github.com/kunalnagarco/action-cve/compare/v1.9.5...v1.9.6) (2024-02-19)


### Chores

* **deps:** lock file maintenance ([8618474](https://github.com/kunalnagarco/action-cve/commit/86184746fba8aa3eed0bbb6f8d83c3a8f0329a41))

## [1.9.5](https://github.com/kunalnagarco/action-cve/compare/v1.9.4...v1.9.5) (2024-02-13)


### Chores

* Update ESLint package ([#155](https://github.com/kunalnagarco/action-cve/issues/155)) ([6f2ffeb](https://github.com/kunalnagarco/action-cve/commit/6f2ffeb2fbe506519710ad5330fd25c66f40f92c))

## [1.9.4](https://github.com/kunalnagarco/action-cve/compare/v1.9.3...v1.9.4) (2024-02-12)


### Chores

* **deps:** lock file maintenance ([192a9b4](https://github.com/kunalnagarco/action-cve/commit/192a9b41625a27e496cdf69e5bda46ba90d8d029))

## [1.9.3](https://github.com/kunalnagarco/action-cve/compare/v1.9.2...v1.9.3) (2024-02-05)


### Chores

* Upgrade Slack webhook package for axios vuln ([#154](https://github.com/kunalnagarco/action-cve/issues/154)) ([1480133](https://github.com/kunalnagarco/action-cve/commit/14801336039503082a85e96ca2e42d664a5c894f))

## [1.9.2](https://github.com/kunalnagarco/action-cve/compare/v1.9.1...v1.9.2) (2024-02-05)


### Bug Fixes

* **deps:** update dependency node-fetch to v2.7.0 ([#146](https://github.com/kunalnagarco/action-cve/issues/146)) ([a257411](https://github.com/kunalnagarco/action-cve/commit/a2574119b77532a89cef8bd0720f72145a4e9fde))


### Chores

* **deps:** lock file maintenance ([5c91367](https://github.com/kunalnagarco/action-cve/commit/5c9136741834b6d28f8b1eb0f181f7b5b7ea13cd))
* **deps:** update dependency conventional-changelog-conventionalcommits to v7 ([#149](https://github.com/kunalnagarco/action-cve/issues/149)) ([b4f950a](https://github.com/kunalnagarco/action-cve/commit/b4f950a2cd6e65890a253b0fd372f6f278cdcbd1))
* Upgrade dependencies ([#153](https://github.com/kunalnagarco/action-cve/issues/153)) ([32ee80d](https://github.com/kunalnagarco/action-cve/commit/32ee80dc29439d073dcbcd2baadc6a12efdcfa15))

### [1.9.1](https://github.com/kunalnagarco/action-cve/compare/v1.9.0...v1.9.1) (2024-02-02)


### Chores

* Update action.yml ([ad63c90](https://github.com/kunalnagarco/action-cve/commit/ad63c90db46ddf900d7945319440ae6514f0b55e))

## [1.9.0](https://github.com/kunalnagarco/action-cve/compare/v1.8.5...v1.9.0) (2024-02-02)


### Features

* Filter alerts by severity ([#151](https://github.com/kunalnagarco/action-cve/issues/151)) ([73e22d9](https://github.com/kunalnagarco/action-cve/commit/73e22d9230e18880377fdd786272d410ca1ea274))

### [1.8.5](https://github.com/kunalnagarco/action-cve/compare/v1.8.4...v1.8.5) (2024-02-01)


### Bug Fixes

* **deps:** update dependency nodemailer to v6.9.9 ([#147](https://github.com/kunalnagarco/action-cve/issues/147)) ([f7f639a](https://github.com/kunalnagarco/action-cve/commit/f7f639a123d5e69558d710056db25a54d2ffd5de))

### [1.8.4](https://github.com/kunalnagarco/action-cve/compare/v1.8.3...v1.8.4) (2024-01-29)


### Chores

* **deps:** lock file maintenance ([ce025b2](https://github.com/kunalnagarco/action-cve/commit/ce025b2fc94985580342f98378a9d97d87262161))

### [1.8.3](https://github.com/kunalnagarco/action-cve/compare/v1.8.2...v1.8.3) (2024-01-22)


### Chores

* **deps:** lock file maintenance ([a368849](https://github.com/kunalnagarco/action-cve/commit/a36884964715072bd39efa1ec62572b1140da291))

### [1.8.2](https://github.com/kunalnagarco/action-cve/compare/v1.8.1...v1.8.2) (2024-01-15)


### Chores

* **deps:** lock file maintenance ([7b61a4f](https://github.com/kunalnagarco/action-cve/commit/7b61a4fe9faa859088f1c2d840173e2457739fa2))

### [1.8.1](https://github.com/kunalnagarco/action-cve/compare/v1.8.0...v1.8.1) (2024-01-08)


### Chores

* **deps:** lock file maintenance ([d4ed4e5](https://github.com/kunalnagarco/action-cve/commit/d4ed4e5330a056b210b6f8b14bbc8aac311f18cc))

## [1.8.0](https://github.com/kunalnagarco/action-cve/compare/v1.7.81...v1.8.0) (2024-01-01)


### Features

* Switch to yarn ([#143](https://github.com/kunalnagarco/action-cve/issues/143)) ([bb547f9](https://github.com/kunalnagarco/action-cve/commit/bb547f9e96ee8949d84df280c75ae7097d9b60b8))

### [1.7.81](https://github.com/kunalnagarco/action-cve/compare/v1.7.80...v1.7.81) (2024-01-01)


### Bug Fixes

* **deps:** update dependency adaptivecards to v2.11.3 ([#142](https://github.com/kunalnagarco/action-cve/issues/142)) ([1c1dd29](https://github.com/kunalnagarco/action-cve/commit/1c1dd29e8bddc36fa659b6c1dd10525b698db262))

### [1.7.80](https://github.com/kunalnagarco/action-cve/compare/v1.7.79...v1.7.80) (2024-01-01)


### Chores

* **deps:** update dependency @slack/types to v2.11.0 ([0132777](https://github.com/kunalnagarco/action-cve/commit/013277792a34f194a4f18db2f30ace824f978f56))

### [1.7.79](https://github.com/kunalnagarco/action-cve/compare/v1.7.78...v1.7.79) (2023-12-25)


### Bug Fixes

* **deps:** update dependency @actions/core to v1.10.1 ([#139](https://github.com/kunalnagarco/action-cve/issues/139)) ([58eb924](https://github.com/kunalnagarco/action-cve/commit/58eb92490f6c1bdbdbfe9014dc44c9699b55468a))

### [1.7.78](https://github.com/kunalnagarco/action-cve/compare/v1.7.77...v1.7.78) (2023-12-25)


### Chores

* **deps:** lock file maintenance ([62194dd](https://github.com/kunalnagarco/action-cve/commit/62194dde1ac89179b421e03665aecc0a79d4cf87))

### [1.7.77](https://github.com/kunalnagarco/action-cve/compare/v1.7.76...v1.7.77) (2023-12-23)


### Bug Fixes

* **deps:** update dependency @actions/github to v5.1.1 ([#140](https://github.com/kunalnagarco/action-cve/issues/140)) ([da52031](https://github.com/kunalnagarco/action-cve/commit/da5203122ae45f17f3a9a959b43d3fbcfa3eb2c0))


### Chores

* **deps:** update dependency node to v16.20.2 ([#138](https://github.com/kunalnagarco/action-cve/issues/138)) ([79451e5](https://github.com/kunalnagarco/action-cve/commit/79451e5c731dbec9b8b26dabb284d2e1975df6ec))

### [1.7.76](https://github.com/kunalnagarco/action-cve/compare/v1.7.75...v1.7.76) (2023-12-18)


### Chores

* **deps:** lock file maintenance ([e15341e](https://github.com/kunalnagarco/action-cve/commit/e15341e8e5c366de0889b45da955846fe0780288))

### [1.7.75](https://github.com/kunalnagarco/action-cve/compare/v1.7.74...v1.7.75) (2023-12-11)


### Chores

* **deps:** lock file maintenance ([f12aa56](https://github.com/kunalnagarco/action-cve/commit/f12aa5644ef4430f346837c378b529b77adaf8da))

### [1.7.74](https://github.com/kunalnagarco/action-cve/compare/v1.7.73...v1.7.74) (2023-12-04)


### Chores

* **deps:** lock file maintenance ([79e448d](https://github.com/kunalnagarco/action-cve/commit/79e448d40f14fa6710de490484c41f7ab8e646f6))

### [1.7.73](https://github.com/kunalnagarco/action-cve/compare/v1.7.72...v1.7.73) (2023-12-01)


### Chores

* **deps:** update dependency @slack/types to v2.10.0 ([37cc47f](https://github.com/kunalnagarco/action-cve/commit/37cc47fe554ab68e15b800bd0c609dc4f6e16427))

### [1.7.72](https://github.com/kunalnagarco/action-cve/compare/v1.7.71...v1.7.72) (2023-11-27)


### Chores

* **deps:** lock file maintenance ([d4106f3](https://github.com/kunalnagarco/action-cve/commit/d4106f3c9fc866872aa8b27429efe87dcdc63916))

### [1.7.71](https://github.com/kunalnagarco/action-cve/compare/v1.7.70...v1.7.71) (2023-11-20)


### Chores

* **deps:** lock file maintenance ([85cb5f3](https://github.com/kunalnagarco/action-cve/commit/85cb5f3ff2a3b5c4df8dc94ee2549497d9199ae8))

### [1.7.70](https://github.com/kunalnagarco/action-cve/compare/v1.7.69...v1.7.70) (2023-11-13)


### Chores

* **deps:** lock file maintenance ([8fac084](https://github.com/kunalnagarco/action-cve/commit/8fac08442599c26ad67f6d5a5bc970c32eed44bb))

### [1.7.69](https://github.com/kunalnagarco/action-cve/compare/v1.7.68...v1.7.69) (2023-11-06)


### Chores

* **deps:** lock file maintenance ([6590735](https://github.com/kunalnagarco/action-cve/commit/65907355ed77e5018404ac7601aa4b0b5fb16693))

### [1.7.68](https://github.com/kunalnagarco/action-cve/compare/v1.7.67...v1.7.68) (2023-11-01)


### Chores

* **deps:** update dependency sort-package-json to v1.57.0 ([009ca5c](https://github.com/kunalnagarco/action-cve/commit/009ca5ce2343c381abcef420890693507a425332))

### [1.7.67](https://github.com/kunalnagarco/action-cve/compare/v1.7.66...v1.7.67) (2023-11-01)


### Chores

* **deps:** update dependency @vercel/ncc to v0.38.1 ([7262bef](https://github.com/kunalnagarco/action-cve/commit/7262befb0fb9045eed29337902afaf2fa0743f5b))

### [1.7.66](https://github.com/kunalnagarco/action-cve/compare/v1.7.65...v1.7.66) (2023-10-30)


### Chores

* **deps:** lock file maintenance ([e6913eb](https://github.com/kunalnagarco/action-cve/commit/e6913eb3db968893c26ad25e1bc1e696381b67e3))

### [1.7.65](https://github.com/kunalnagarco/action-cve/compare/v1.7.64...v1.7.65) (2023-10-23)


### Chores

* **deps:** lock file maintenance ([f778797](https://github.com/kunalnagarco/action-cve/commit/f7787978515c482ab8cab1ea70b9529b93fa9890))

### [1.7.64](https://github.com/kunalnagarco/action-cve/compare/v1.7.63...v1.7.64) (2023-10-16)


### Chores

* **deps:** lock file maintenance ([a6b486e](https://github.com/kunalnagarco/action-cve/commit/a6b486e1b8cac72dc5687636246fee2615361dd4))

### [1.7.63](https://github.com/kunalnagarco/action-cve/compare/v1.7.62...v1.7.63) (2023-10-01)


### Chores

* **deps:** update dependency @vercel/ncc to v0.38.0 ([470245f](https://github.com/kunalnagarco/action-cve/commit/470245f199af4c57353e960aed6ec6c9c98b07d1))

### [1.7.62](https://github.com/kunalnagarco/action-cve/compare/v1.7.61...v1.7.62) (2023-10-01)


### Chores

* **deps:** update dependency @slack/types to v2.9.0 ([327b4b2](https://github.com/kunalnagarco/action-cve/commit/327b4b21928b6475021ccf086c20aa1531b72607))

### [1.7.61](https://github.com/kunalnagarco/action-cve/compare/v1.7.60...v1.7.61) (2023-10-01)


### Chores

* **deps:** update dependency eslint-plugin-github to v4.10.1 ([058af72](https://github.com/kunalnagarco/action-cve/commit/058af72dafed0eff354d4718ec0173c315213be1))

### [1.7.60](https://github.com/kunalnagarco/action-cve/compare/v1.7.59...v1.7.60) (2023-09-25)


### Chores

* **deps:** lock file maintenance ([9ab7126](https://github.com/kunalnagarco/action-cve/commit/9ab71269b29022e8069a1ee2cceea18bf2930c41))

### [1.7.59](https://github.com/kunalnagarco/action-cve/compare/v1.7.58...v1.7.59) (2023-09-18)


### Chores

* **deps:** lock file maintenance ([2a14aea](https://github.com/kunalnagarco/action-cve/commit/2a14aea40dd24b38f8a0ded77efcdf160a28ab35))

### [1.7.58](https://github.com/kunalnagarco/action-cve/compare/v1.7.57...v1.7.58) (2023-09-11)


### Chores

* **deps:** lock file maintenance ([9481f81](https://github.com/kunalnagarco/action-cve/commit/9481f81dd508009d2729a7bfc6d8bf2e2aa67764))

### [1.7.57](https://github.com/kunalnagarco/action-cve/compare/v1.7.56...v1.7.57) (2023-09-04)


### Chores

* **deps:** lock file maintenance ([43d15a2](https://github.com/kunalnagarco/action-cve/commit/43d15a203c8a5466a3f8d23fe61c2251890aea4a))

### [1.7.56](https://github.com/kunalnagarco/action-cve/compare/v1.7.55...v1.7.56) (2023-09-01)


### Chores

* **deps:** update dependency eslint-plugin-github to v4.10.0 ([222eeab](https://github.com/kunalnagarco/action-cve/commit/222eeabb5430ff03acb56891f7890fb9b8dbd25a))

### [1.7.55](https://github.com/kunalnagarco/action-cve/compare/v1.7.54...v1.7.55) (2023-09-01)


### Chores

* **deps:** update dependency @types/node to v17.0.45 ([d617f7d](https://github.com/kunalnagarco/action-cve/commit/d617f7d0ac88cb56b8d4d803f4357026c0ff789f))

### [1.7.54](https://github.com/kunalnagarco/action-cve/compare/v1.7.53...v1.7.54) (2023-08-28)


### Chores

* **deps:** lock file maintenance ([60a05bc](https://github.com/kunalnagarco/action-cve/commit/60a05bc5f150e726e5f78c13191fc9cd1c55e790))

### [1.7.53](https://github.com/kunalnagarco/action-cve/compare/v1.7.52...v1.7.53) (2023-08-21)


### Chores

* **deps:** lock file maintenance ([d9332f5](https://github.com/kunalnagarco/action-cve/commit/d9332f59437303efdc115f1f11314c7ff0c7ac1a))

### [1.7.52](https://github.com/kunalnagarco/action-cve/compare/v1.7.51...v1.7.52) (2023-08-14)


### Chores

* **deps:** lock file maintenance ([80cb3bb](https://github.com/kunalnagarco/action-cve/commit/80cb3bb55c48c1003b99a9333ae3616810fd9ce2))

### [1.7.51](https://github.com/kunalnagarco/action-cve/compare/v1.7.50...v1.7.51) (2023-08-10)


### Chores

* **deps:** update dependency lint-staged to v12.5.0 ([d81f689](https://github.com/kunalnagarco/action-cve/commit/d81f6895eeed7f190ed8d5b0a7da998ed16610e5))

### [1.7.50](https://github.com/kunalnagarco/action-cve/compare/v1.7.49...v1.7.50) (2023-08-09)


### Chores

* **deps:** update dependency eslint-plugin-github to v4.9.2 ([0b723bd](https://github.com/kunalnagarco/action-cve/commit/0b723bd36f3f0f5c1629ad3a40c6182f37c0d259))

### [1.7.49](https://github.com/kunalnagarco/action-cve/compare/v1.7.48...v1.7.49) (2023-08-09)


### Chores

* **deps:** update semantic-release monorepo ([35854e1](https://github.com/kunalnagarco/action-cve/commit/35854e12f1174615c2aa27e015b9080571716a2b))

### [1.7.48](https://github.com/kunalnagarco/action-cve/compare/v1.7.47...v1.7.48) (2023-08-07)


### Chores

* **deps:** lock file maintenance ([e3033c8](https://github.com/kunalnagarco/action-cve/commit/e3033c8542677003364ab67cea01dabef64a083c))

### [1.7.47](https://github.com/kunalnagarco/action-cve/compare/v1.7.46...v1.7.47) (2023-07-31)


### Chores

* **deps:** lock file maintenance ([1c1d50a](https://github.com/kunalnagarco/action-cve/commit/1c1d50a58891349f14079eb049229f0126353571))

### [1.7.46](https://github.com/kunalnagarco/action-cve/compare/v1.7.45...v1.7.46) (2023-07-24)


### Chores

* **deps:** lock file maintenance ([bf4ff01](https://github.com/kunalnagarco/action-cve/commit/bf4ff010721fd78dbfdb6dedf5d5f7bd0b49e8ed))

### [1.7.45](https://github.com/kunalnagarco/action-cve/compare/v1.7.44...v1.7.45) (2023-07-17)


### Chores

* **deps:** lock file maintenance ([8760133](https://github.com/kunalnagarco/action-cve/commit/8760133fdb2e84775fa29adfb6abaa20c35570ed))

### [1.7.44](https://github.com/kunalnagarco/action-cve/compare/v1.7.43...v1.7.44) (2023-07-03)


### Chores

* **deps:** lock file maintenance ([7dc2085](https://github.com/kunalnagarco/action-cve/commit/7dc2085c13b1a1cb892f9e602224079f2b5e0f70))

### [1.7.43](https://github.com/kunalnagarco/action-cve/compare/v1.7.42...v1.7.43) (2023-06-26)


### Chores

* **deps:** lock file maintenance ([38cbc41](https://github.com/kunalnagarco/action-cve/commit/38cbc4165758881b5fa8b822811c7d32ad06d380))

### [1.7.42](https://github.com/kunalnagarco/action-cve/compare/v1.7.41...v1.7.42) (2023-06-19)


### Bug Fixes

* **deps:** update dependency node-fetch to v2.6.11 ([#134](https://github.com/kunalnagarco/action-cve/issues/134)) ([d60c248](https://github.com/kunalnagarco/action-cve/commit/d60c248241c0ddcc020ead73d283e30b4b1527c0))

### [1.7.41](https://github.com/kunalnagarco/action-cve/compare/v1.7.40...v1.7.41) (2023-06-12)


### Chores

* **deps:** lock file maintenance ([b964835](https://github.com/kunalnagarco/action-cve/commit/b9648356a5cf910e920ebedbca559f4a0d4021e1))

### [1.7.40](https://github.com/kunalnagarco/action-cve/compare/v1.7.39...v1.7.40) (2023-06-01)


### Chores

* **deps:** update dependency @vercel/ncc to v0.36.1 ([9540919](https://github.com/kunalnagarco/action-cve/commit/95409193934a7192b73dfe20230b9dddd14900c2))

### [1.7.39](https://github.com/kunalnagarco/action-cve/compare/v1.7.38...v1.7.39) (2023-05-29)


### Chores

* **deps:** lock file maintenance ([a57c2be](https://github.com/kunalnagarco/action-cve/commit/a57c2be7b66d1d8eaf95782a9a70b7b7b0e4d734))

### [1.7.38](https://github.com/kunalnagarco/action-cve/compare/v1.7.37...v1.7.38) (2023-05-22)


### Chores

* **deps:** lock file maintenance ([58cc3e0](https://github.com/kunalnagarco/action-cve/commit/58cc3e0db5c93da262ebc4be2ad7d5648cb28ba9))

### [1.7.37](https://github.com/kunalnagarco/action-cve/compare/v1.7.36...v1.7.37) (2023-05-15)


### Chores

* **deps:** lock file maintenance ([8878b18](https://github.com/kunalnagarco/action-cve/commit/8878b18a76c7e2b9732ff16cdba88c19f55094a5))

### [1.7.36](https://github.com/kunalnagarco/action-cve/compare/v1.7.35...v1.7.36) (2023-05-08)


### Chores

* **deps:** lock file maintenance ([2f62575](https://github.com/kunalnagarco/action-cve/commit/2f6257532194f15ab097e424c0141b60cbc7417d))

### [1.7.35](https://github.com/kunalnagarco/action-cve/compare/v1.7.34...v1.7.35) (2023-05-03)


### Chores

* Update ESLint config ([#133](https://github.com/kunalnagarco/action-cve/issues/133)) ([cb6bcca](https://github.com/kunalnagarco/action-cve/commit/cb6bcca4ec9b2ff0f85325786ebb2f2dfe4f5ddf))

### [1.7.34](https://github.com/kunalnagarco/action-cve/compare/v1.7.33...v1.7.34) (2023-04-24)


### Chores

* **deps:** lock file maintenance ([e3bbea8](https://github.com/kunalnagarco/action-cve/commit/e3bbea82527b63878c51c09a15ea1b4cda26536f))

### [1.7.33](https://github.com/kunalnagarco/action-cve/compare/v1.7.32...v1.7.33) (2023-04-10)


### Chores

* **deps:** lock file maintenance ([5cf64fa](https://github.com/kunalnagarco/action-cve/commit/5cf64fa80a1303f02b069cd488935666c5c085ea))

### [1.7.32](https://github.com/kunalnagarco/action-cve/compare/v1.7.31...v1.7.32) (2023-03-27)


### Bug Fixes

* **deps:** update dependency node-fetch to v2.6.9 ([#131](https://github.com/kunalnagarco/action-cve/issues/131)) ([4dd6d7a](https://github.com/kunalnagarco/action-cve/commit/4dd6d7a4ffabd6132ed703038e5f23212c5bfb77))

### [1.7.31](https://github.com/kunalnagarco/action-cve/compare/v1.7.30...v1.7.31) (2023-03-27)


### Chores

* **deps:** lock file maintenance ([cbb6984](https://github.com/kunalnagarco/action-cve/commit/cbb6984e36636a3e534f17958053fe56f86b304f))

### [1.7.30](https://github.com/kunalnagarco/action-cve/compare/v1.7.29...v1.7.30) (2023-03-20)


### Chores

* **deps:** lock file maintenance ([bb7d543](https://github.com/kunalnagarco/action-cve/commit/bb7d54373cc950e8c4da8a11357635c7c1786c7f))

### [1.7.29](https://github.com/kunalnagarco/action-cve/compare/v1.7.28...v1.7.29) (2023-03-13)


### Chores

* **deps:** lock file maintenance ([51fce7a](https://github.com/kunalnagarco/action-cve/commit/51fce7a70198725ad49a11d592c9eadbe57962c9))

### [1.7.28](https://github.com/kunalnagarco/action-cve/compare/v1.7.27...v1.7.28) (2023-03-06)


### Chores

* **deps:** lock file maintenance ([81e842f](https://github.com/kunalnagarco/action-cve/commit/81e842f4bf3ddb8e558a256cc6d92bcca3ad8efd))

### [1.7.27](https://github.com/kunalnagarco/action-cve/compare/v1.7.26...v1.7.27) (2023-02-27)


### Chores

* **deps:** lock file maintenance ([611a71a](https://github.com/kunalnagarco/action-cve/commit/611a71a473df5e8135535fe9355015d25f5116b2))

### [1.7.26](https://github.com/kunalnagarco/action-cve/compare/v1.7.25...v1.7.26) (2023-02-13)


### Chores

* **deps:** lock file maintenance ([b40cf28](https://github.com/kunalnagarco/action-cve/commit/b40cf28b43392ec0f753559c8ef955a0822d531c))

### [1.7.25](https://github.com/kunalnagarco/action-cve/compare/v1.7.24...v1.7.25) (2023-02-06)


### Chores

* **deps:** lock file maintenance ([adbd7f2](https://github.com/kunalnagarco/action-cve/commit/adbd7f2a29c91e788717ec4d18bde132f041d732))

### [1.7.24](https://github.com/kunalnagarco/action-cve/compare/v1.7.23...v1.7.24) (2023-01-23)


### Chores

* **deps:** lock file maintenance ([eadc038](https://github.com/kunalnagarco/action-cve/commit/eadc03834b114709a908b8a5f0b2e0c3b29db0a8))

### [1.7.23](https://github.com/kunalnagarco/action-cve/compare/v1.7.22...v1.7.23) (2023-01-16)


### Chores

* **deps:** lock file maintenance ([1562a80](https://github.com/kunalnagarco/action-cve/commit/1562a804af42c7cdbf2a7ffbbdc53ef3bcf815c9))

### [1.7.22](https://github.com/kunalnagarco/action-cve/compare/v1.7.21...v1.7.22) (2023-01-14)


### Chores

* **deps:** lock file maintenance ([#130](https://github.com/kunalnagarco/action-cve/issues/130)) ([653e725](https://github.com/kunalnagarco/action-cve/commit/653e72553d5dc76e28eec501c010c43ad334581d))

### [1.7.21](https://github.com/kunalnagarco/action-cve/compare/v1.7.20...v1.7.21) (2023-01-02)


### Chores

* **deps:** lock file maintenance ([#127](https://github.com/kunalnagarco/action-cve/issues/127)) ([e7cdc1c](https://github.com/kunalnagarco/action-cve/commit/e7cdc1cac7bb1261e1dc7733656dc4a5ce49ea82))
* **deps:** update dependency @vercel/ncc to v0.36.0 ([#128](https://github.com/kunalnagarco/action-cve/issues/128)) ([81caab9](https://github.com/kunalnagarco/action-cve/commit/81caab91d0ed1013f3385404cbf95dad87593f1b))
* **deps:** update dependency eslint to v8.31.0 ([#129](https://github.com/kunalnagarco/action-cve/issues/129)) ([0fda4f9](https://github.com/kunalnagarco/action-cve/commit/0fda4f9a405a633fa9285738478629c1198eb2d8))

### [1.7.20](https://github.com/kunalnagarco/action-cve/compare/v1.7.19...v1.7.20) (2022-12-05)


### Chores

* **deps:** lock file maintenance ([#126](https://github.com/kunalnagarco/action-cve/issues/126)) ([65e8031](https://github.com/kunalnagarco/action-cve/commit/65e80311b2a4061c15439c80b5580f0f746e5873))

### [1.7.19](https://github.com/kunalnagarco/action-cve/compare/v1.7.18...v1.7.19) (2022-12-03)


### Chores

* **deps:** lock file maintenance ([#123](https://github.com/kunalnagarco/action-cve/issues/123)) ([f6ecbe8](https://github.com/kunalnagarco/action-cve/commit/f6ecbe8fe573e4647bfa8be8f00f572cfe0981c5))
* **deps:** update dependency @slack/types to v2.8.0 ([#125](https://github.com/kunalnagarco/action-cve/issues/125)) ([2aeac4a](https://github.com/kunalnagarco/action-cve/commit/2aeac4ae6efc9d120c33196594e53bbf00296b3a))
* **deps:** update semantic-release monorepo ([#124](https://github.com/kunalnagarco/action-cve/issues/124)) ([4804f6c](https://github.com/kunalnagarco/action-cve/commit/4804f6cf18bc162e361890e3cc2b191096e127a6))

### [1.7.18](https://github.com/kunalnagarco/action-cve/compare/v1.7.17...v1.7.18) (2022-11-27)


### Chores

* **deps:** lock file maintenance ([#122](https://github.com/kunalnagarco/action-cve/issues/122)) ([bb7fe2d](https://github.com/kunalnagarco/action-cve/commit/bb7fe2d069c70b3678db06b29bfa25a6a3e63f7c))

### [1.7.17](https://github.com/kunalnagarco/action-cve/compare/v1.7.16...v1.7.17) (2022-11-07)


### Chores

* **deps:** lock file maintenance ([#120](https://github.com/kunalnagarco/action-cve/issues/120)) ([03a07db](https://github.com/kunalnagarco/action-cve/commit/03a07db81e355028366b7764b644132b90685dd5))

### [1.7.16](https://github.com/kunalnagarco/action-cve/compare/v1.7.15...v1.7.16) (2022-10-17)


### Chores

* **deps:** lock file maintenance ([#119](https://github.com/kunalnagarco/action-cve/issues/119)) ([2ad3723](https://github.com/kunalnagarco/action-cve/commit/2ad3723f864dbff98b78f4086b0ddae22544e109))

### [1.7.15](https://github.com/kunalnagarco/action-cve/compare/v1.7.14...v1.7.15) (2022-10-10)


### Chores

* **deps:** lock file maintenance ([#118](https://github.com/kunalnagarco/action-cve/issues/118)) ([6f57e17](https://github.com/kunalnagarco/action-cve/commit/6f57e17b88ac6284dc3581d6d3bca923ec908fec))
* **deps:** update dependency @types/jest to v27.5.2 ([#116](https://github.com/kunalnagarco/action-cve/issues/116)) ([301d4d3](https://github.com/kunalnagarco/action-cve/commit/301d4d348b0f8952e3d51d49c2da9ce37d11e1ff))

### [1.7.14](https://github.com/kunalnagarco/action-cve/compare/v1.7.13...v1.7.14) (2022-10-05)


### Chores

* **deps:** lock file maintenance ([#117](https://github.com/kunalnagarco/action-cve/issues/117)) ([7e96e3f](https://github.com/kunalnagarco/action-cve/commit/7e96e3fcae435de3de1fcc10d35b4b6d037009fd))
* **deps:** update dependency @slack/types to v2.7.0 ([#115](https://github.com/kunalnagarco/action-cve/issues/115)) ([0463c8d](https://github.com/kunalnagarco/action-cve/commit/0463c8d3112c1d02535d74e2c95acfc61221cdac))

### [1.7.13](https://github.com/kunalnagarco/action-cve/compare/v1.7.12...v1.7.13) (2022-09-30)


### Chores

* **deps:** lock file maintenance ([#109](https://github.com/kunalnagarco/action-cve/issues/109)) ([d6667a1](https://github.com/kunalnagarco/action-cve/commit/d6667a1e927c252b6615ff063199d0f2a7e0b112))
* **deps:** update dependency @actions/core to 1.9.1 [security] ([#110](https://github.com/kunalnagarco/action-cve/issues/110)) ([98cc16f](https://github.com/kunalnagarco/action-cve/commit/98cc16f73564c93a022cc8b6040f226a62cb1321))

### [1.7.12](https://github.com/kunalnagarco/action-cve/compare/v1.7.11...v1.7.12) (2022-09-05)


### Bug Fixes

* **deps:** update dependency nodemailer to v6.7.8 ([#112](https://github.com/kunalnagarco/action-cve/issues/112)) ([a0418b8](https://github.com/kunalnagarco/action-cve/commit/a0418b8bcdf8779e31cb08082cd0c819596ead15))


### Chores

* **deps:** update semantic-release monorepo ([#111](https://github.com/kunalnagarco/action-cve/issues/111)) ([726badf](https://github.com/kunalnagarco/action-cve/commit/726badf86d571cbba308512a9beb5555bfd3e6b5))

### [1.7.11](https://github.com/kunalnagarco/action-cve/compare/v1.7.10...v1.7.11) (2022-08-06)


### Bug Fixes

* **deps:** update dependency nodemailer to v6.7.7 ([#107](https://github.com/kunalnagarco/action-cve/issues/107)) ([ee1e6a2](https://github.com/kunalnagarco/action-cve/commit/ee1e6a2a67739ce9fcd4b6c7c79ebde66de85977))


### Chores

* **deps:** lock file maintenance ([#108](https://github.com/kunalnagarco/action-cve/issues/108)) ([6d060b2](https://github.com/kunalnagarco/action-cve/commit/6d060b24be1d6ba530821dd78caddf2fcb6f9167))
* **deps:** update dependency eslint-plugin-github to v4.3.7 ([#106](https://github.com/kunalnagarco/action-cve/issues/106)) ([5a6ab37](https://github.com/kunalnagarco/action-cve/commit/5a6ab37cd3b8826e4dbc50650699fc24cc7a87ea))

### [1.7.10](https://github.com/kunalnagarco/action-cve/compare/v1.7.9...v1.7.10) (2022-08-01)


### Chores

* **deps:** update dependency @octokit/graphql-schema to v10.74.2 ([#104](https://github.com/kunalnagarco/action-cve/issues/104)) ([2cbd487](https://github.com/kunalnagarco/action-cve/commit/2cbd487d9b4d236dd2512ab430f29ebbc84c3add))
* **deps:** update dependency @semantic-release/github to v8.0.5 ([#105](https://github.com/kunalnagarco/action-cve/issues/105)) ([399d8c5](https://github.com/kunalnagarco/action-cve/commit/399d8c5262d36a072adf5efe22563d116a663676))

### [1.7.9](https://github.com/kunalnagarco/action-cve/compare/v1.7.8...v1.7.9) (2022-07-25)


### Chores

* **deps:** lock file maintenance ([#103](https://github.com/kunalnagarco/action-cve/issues/103)) ([a177607](https://github.com/kunalnagarco/action-cve/commit/a1776076fb2489da681a2c8cc7e652e1cac1ef92))

### [1.7.8](https://github.com/kunalnagarco/action-cve/compare/v1.7.7...v1.7.8) (2022-07-18)


### Chores

* **deps:** lock file maintenance ([#102](https://github.com/kunalnagarco/action-cve/issues/102)) ([d2301f1](https://github.com/kunalnagarco/action-cve/commit/d2301f176aa9040fd51fe0685a320d1dd2288a6e))

### [1.7.7](https://github.com/kunalnagarco/action-cve/compare/v1.7.6...v1.7.7) (2022-07-11)


### Chores

* **deps:** lock file maintenance ([#100](https://github.com/kunalnagarco/action-cve/issues/100)) ([adcae6e](https://github.com/kunalnagarco/action-cve/commit/adcae6ece0b7aea8c89f1b598417ffae748f56ee))

### [1.7.6](https://github.com/kunalnagarco/action-cve/compare/v1.7.5...v1.7.6) (2022-07-09)


### Bug Fixes

* Enforce a max count when sending alerts to Slack ([#99](https://github.com/kunalnagarco/action-cve/issues/99)) ([d801242](https://github.com/kunalnagarco/action-cve/commit/d8012429b988057c580822cac81175245e80ca58))

### [1.7.5](https://github.com/kunalnagarco/action-cve/compare/v1.7.4...v1.7.5) (2022-07-04)


### Chores

* **deps:** lock file maintenance ([#98](https://github.com/kunalnagarco/action-cve/issues/98)) ([98403c7](https://github.com/kunalnagarco/action-cve/commit/98403c746d4857f6cde887bc642ec09fd667d9ee))

### [1.7.4](https://github.com/kunalnagarco/action-cve/compare/v1.7.3...v1.7.4) (2022-07-04)


### Chores

* **deps:** lock file maintenance ([#97](https://github.com/kunalnagarco/action-cve/issues/97)) ([f6d37a0](https://github.com/kunalnagarco/action-cve/commit/f6d37a08139bf601dbc926c34b4acfa08b8c49dd))

### [1.7.3](https://github.com/kunalnagarco/action-cve/compare/v1.7.2...v1.7.3) (2022-07-03)


### Chores

* **deps:** pin dependencies ([#95](https://github.com/kunalnagarco/action-cve/issues/95)) ([8186816](https://github.com/kunalnagarco/action-cve/commit/81868166347cbe3b5ff20b977b011b43bb7b143d))

### [1.7.2](https://github.com/kunalnagarco/action-cve/compare/v1.7.1...v1.7.2) (2022-07-03)


### Chores

* **deps:** update dependency @types/node-fetch to v2.6.2 ([#96](https://github.com/kunalnagarco/action-cve/issues/96)) ([edb3534](https://github.com/kunalnagarco/action-cve/commit/edb353481be89162aed61543fa2fbb0e0f3be0ea))

### [1.7.1](https://github.com/kunalnagarco/action-cve/compare/v1.7.0...v1.7.1) (2022-06-30)


### Bug Fixes

* Dismissed or Fixed alerts should not be included in the list ([#94](https://github.com/kunalnagarco/action-cve/issues/94)) ([2d3d468](https://github.com/kunalnagarco/action-cve/commit/2d3d4683d373c70f190a945ee4c4e647cd50ab67))


### Chores

* **deps:** lock file maintenance ([#93](https://github.com/kunalnagarco/action-cve/issues/93)) ([02b0c26](https://github.com/kunalnagarco/action-cve/commit/02b0c26ca556c2098521a1f88443e6232b786ded))

## [1.7.0](https://github.com/kunalnagarco/action-cve/compare/v1.6.14...v1.7.0) (2022-06-26)


### Features

* Add new destination - Email ([#91](https://github.com/kunalnagarco/action-cve/issues/91)) ([2f0b324](https://github.com/kunalnagarco/action-cve/commit/2f0b324b2974c46b61c5643beb67fb2179cda835))

### [1.6.14](https://github.com/kunalnagarco/action-cve/compare/v1.6.13...v1.6.14) (2022-06-21)


### Chores

* **deps:** lock file maintenance ([#88](https://github.com/kunalnagarco/action-cve/issues/88)) ([7c604d7](https://github.com/kunalnagarco/action-cve/commit/7c604d7b2b27e5621ed6516ebe052675f3a55853))

### [1.6.13](https://github.com/kunalnagarco/action-cve/compare/v1.6.12...v1.6.13) (2022-06-18)


### Chores

* **deps:** lock file maintenance ([#87](https://github.com/kunalnagarco/action-cve/issues/87)) ([d39def3](https://github.com/kunalnagarco/action-cve/commit/d39def3d86a8d5b7ff45ad6ac3ee031ef439db6c))

### [1.6.12](https://github.com/kunalnagarco/action-cve/compare/v1.6.11...v1.6.12) (2022-06-11)


### Chores

* **deps:** lock file maintenance ([#85](https://github.com/kunalnagarco/action-cve/issues/85)) ([532426c](https://github.com/kunalnagarco/action-cve/commit/532426c102e02cbe1ad08e49b8aea07c569bfc52))
* **deps:** update dependency semantic-release to 19.0.3 [security] ([#86](https://github.com/kunalnagarco/action-cve/issues/86)) ([1726dca](https://github.com/kunalnagarco/action-cve/commit/1726dca57e4bcc6e88193830f16cea3144c0233c))

### [1.6.11](https://github.com/kunalnagarco/action-cve/compare/v1.6.10...v1.6.11) (2022-06-04)


### Bug Fixes

* **deps:** update dependency @actions/github to v5.0.3 ([#84](https://github.com/kunalnagarco/action-cve/issues/84)) ([474d4a1](https://github.com/kunalnagarco/action-cve/commit/474d4a1b1af102687861c045ae4ba093f67f34d1))


### Chores

* **deps:** update dependency ts-jest to v27.1.5 ([#83](https://github.com/kunalnagarco/action-cve/issues/83)) ([4fa64d9](https://github.com/kunalnagarco/action-cve/commit/4fa64d929c3db0b5413fb53d00c011df0acf2dcb))

### [1.6.10](https://github.com/kunalnagarco/action-cve/compare/v1.6.9...v1.6.10) (2022-05-30)


### Chores

* **deps:** lock file maintenance ([#82](https://github.com/kunalnagarco/action-cve/issues/82)) ([2e9fa3d](https://github.com/kunalnagarco/action-cve/commit/2e9fa3d15276ec0b6bb94039800e03c145000bd7))

### [1.6.9](https://github.com/kunalnagarco/action-cve/compare/v1.6.8...v1.6.9) (2022-05-26)


### Chores

* **deps:** lock file maintenance ([#81](https://github.com/kunalnagarco/action-cve/issues/81)) ([1f3501d](https://github.com/kunalnagarco/action-cve/commit/1f3501da91fd62752253ae33cd22a4f615bdd2ed))

### [1.6.8](https://github.com/kunalnagarco/action-cve/compare/v1.6.7...v1.6.8) (2022-05-02)


### Chores

* **deps:** lock file maintenance ([#80](https://github.com/kunalnagarco/action-cve/issues/80)) ([bd709c8](https://github.com/kunalnagarco/action-cve/commit/bd709c81f27095d9939dca795f5f43aa89432ded))

### [1.6.7](https://github.com/kunalnagarco/action-cve/compare/v1.6.6...v1.6.7) (2022-05-02)


### Bug Fixes

* **deps:** update dependency @actions/github to v5.0.1 ([#78](https://github.com/kunalnagarco/action-cve/issues/78)) ([b755049](https://github.com/kunalnagarco/action-cve/commit/b755049ced1c4fd1f6e4c4335acc619dcc1b6b3c))


### Chores

* **deps:** lock file maintenance ([#75](https://github.com/kunalnagarco/action-cve/issues/75)) ([0fed017](https://github.com/kunalnagarco/action-cve/commit/0fed017bdd90a3325847213a500a1ce4a2cc0330))
* **deps:** update dependency @types/node-fetch to v2.6.1 ([#79](https://github.com/kunalnagarco/action-cve/issues/79)) ([c3059b8](https://github.com/kunalnagarco/action-cve/commit/c3059b8ba985e0b2e52ece0bd4c63287a0ae649d))
* **deps:** update dependency @vercel/ncc to v0.33.4 ([#76](https://github.com/kunalnagarco/action-cve/issues/76)) ([349488f](https://github.com/kunalnagarco/action-cve/commit/349488f292538389a298de8702bf4898cfda3fca))
* **deps:** update dependency ts-jest to v27.1.4 ([#77](https://github.com/kunalnagarco/action-cve/issues/77)) ([8acaa69](https://github.com/kunalnagarco/action-cve/commit/8acaa699c4e9d4f8ec49b200f55515c5a3c8e030))

### [1.6.6](https://github.com/kunalnagarco/action-cve/compare/v1.6.5...v1.6.6) (2022-04-17)


### Chores

* **deps:** lock file maintenance ([#73](https://github.com/kunalnagarco/action-cve/issues/73)) ([0967866](https://github.com/kunalnagarco/action-cve/commit/096786649c6ae40f2a66552178083d05c87f171b))
* **deps:** update dependency @semantic-release/github to v8.0.4 ([#71](https://github.com/kunalnagarco/action-cve/issues/71)) ([335d9dc](https://github.com/kunalnagarco/action-cve/commit/335d9dc0ec2cd3a54d1695cab75c3f1a6657fd60))
* **deps:** update dependency eslint-plugin-github to v4.3.6 ([#72](https://github.com/kunalnagarco/action-cve/issues/72)) ([48eefb4](https://github.com/kunalnagarco/action-cve/commit/48eefb49d5f4554af44180474b5aac30ead2011c))

### [1.6.5](https://github.com/kunalnagarco/action-cve/compare/v1.6.4...v1.6.5) (2022-03-31)


### Chores

* **deps:** lock file maintenance ([#70](https://github.com/kunalnagarco/action-cve/issues/70)) ([40f5bb6](https://github.com/kunalnagarco/action-cve/commit/40f5bb6455ccfff36bf949bd1ef28252aed09697))

### [1.6.4](https://github.com/kunalnagarco/action-cve/compare/v1.6.3...v1.6.4) (2022-03-20)


### Chores

* **deps:** lock file maintenance ([#69](https://github.com/kunalnagarco/action-cve/issues/69)) ([4784468](https://github.com/kunalnagarco/action-cve/commit/47844687f0ca2b35c4e6a95504d566dfaca5ec5e))

### [1.6.3](https://github.com/kunalnagarco/action-cve/compare/v1.6.2...v1.6.3) (2022-03-07)


### Chores

* Lock file maintenance ([#64](https://github.com/kunalnagarco/action-cve/issues/64)) ([18ade24](https://github.com/kunalnagarco/action-cve/commit/18ade2410217dea0e73eb9f237015cd3d0e87e4f))

### [1.6.2](https://github.com/kunalnagarco/action-cve/compare/v1.6.1...v1.6.2) (2022-02-14)


### Chores

* Lock file maintenance ([#63](https://github.com/kunalnagarco/action-cve/issues/63)) ([398c949](https://github.com/kunalnagarco/action-cve/commit/398c949ec20a5da09ba881527b45b8e0baf50874))

### [1.6.1](https://github.com/kunalnagarco/action-cve/compare/v1.6.0...v1.6.1) (2022-01-19)


### Chores

* Lock file maintenance ([#55](https://github.com/kunalnagarco/action-cve/issues/55)) ([fd97523](https://github.com/kunalnagarco/action-cve/commit/fd97523cb14c1a8477b9f6dbc42d6d0c8a4244c9))

## [1.6.0](https://github.com/kunalnagarco/action-cve/compare/v1.5.2...v1.6.0) (2022-01-19)


### Features

* Update dependency marked to 4.0.10 [SECURITY] ([#56](https://github.com/kunalnagarco/action-cve/issues/56)) ([4a4419c](https://github.com/kunalnagarco/action-cve/commit/4a4419c5cb166a76c38ddada51a7f83969171518))

### [1.5.2](https://github.com/kunalnagarco/action-cve/compare/v1.5.1...v1.5.2) (2022-01-19)


### Chores

* Update node version to 16.x ([#57](https://github.com/kunalnagarco/action-cve/issues/57)) ([984b6e1](https://github.com/kunalnagarco/action-cve/commit/984b6e188d75b939333fc6f1d25c6c76fec01d83))

### [1.5.1](https://github.com/kunalnagarco/action-cve/compare/v1.5.0...v1.5.1) (2022-01-15)


### Chores

* Lock file maintenance ([#53](https://github.com/kunalnagarco/action-cve/issues/53)) ([efa649e](https://github.com/kunalnagarco/action-cve/commit/efa649eda7fa185d8f6ec5dc0c9cfa30acc1c569))

## [1.5.0](https://github.com/kunalnagarco/action-cve/compare/v1.4.3...v1.5.0) (2022-01-15)


### Features

* Add destination - Microsoft Teams (channels) ([#49](https://github.com/kunalnagarco/action-cve/issues/49)) ([14ae886](https://github.com/kunalnagarco/action-cve/commit/14ae886804ace008533b26cd4d20398773f92266))

### [1.4.3](https://github.com/kunalnagarco/action-cve/compare/v1.4.2...v1.4.3) (2022-01-04)


### Chores

* Lock file maintenance ([#52](https://github.com/kunalnagarco/action-cve/issues/52)) ([92a81ea](https://github.com/kunalnagarco/action-cve/commit/92a81eabe62d558c3ee72809ef096120a8d127db))

### [1.4.2](https://github.com/kunalnagarco/action-cve/compare/v1.4.1...v1.4.2) (2021-12-28)


### Chores

* Lock file maintenance ([#48](https://github.com/kunalnagarco/action-cve/issues/48)) ([b158606](https://github.com/kunalnagarco/action-cve/commit/b158606f4d72bb9e299c05c3e8363141076395b0))

### [1.4.1](https://github.com/kunalnagarco/action-cve/compare/v1.4.0...v1.4.1) (2021-12-22)


### Chores

* Add fetch wrapper ([#47](https://github.com/kunalnagarco/action-cve/issues/47)) ([e33610d](https://github.com/kunalnagarco/action-cve/commit/e33610d98ff6b9bc0d6b82038c0cd4d194c702f2))

## [1.4.0](https://github.com/kunalnagarco/action-cve/compare/v1.3.3...v1.4.0) (2021-12-20)


### Features

* Add destination - Zenduty ([#45](https://github.com/kunalnagarco/action-cve/issues/45)) ([b721e89](https://github.com/kunalnagarco/action-cve/commit/b721e89f86a31871252d4997336b7383f8c75cfd))

### [1.3.3](https://github.com/kunalnagarco/action-cve/compare/v1.3.2...v1.3.3) (2021-11-26)


### Chores

* Lock file maintenance ([#38](https://github.com/kunalnagarco/action-cve/issues/38)) ([fe3bf41](https://github.com/kunalnagarco/action-cve/commit/fe3bf4161e6e6ae355399cf0291bc982ac17ecf6))

### [1.3.2](https://github.com/kunalnagarco/action-cve/compare/v1.3.1...v1.3.2) (2021-11-11)


### Bug Fixes

* set-value CVE-2021-23440 ([f73da83](https://github.com/kunalnagarco/action-cve/commit/f73da83194e9a37ba5ed569966df9617a22315b2))
* Upgrade ts-jest to fix Jest failing ([ec2a164](https://github.com/kunalnagarco/action-cve/commit/ec2a164b9b8ba2eabb2db5cdd7c690da9b3205a3))

### [1.3.1](https://github.com/kunalnagarco/action-cve/compare/v1.3.0...v1.3.1) (2021-11-11)


### Chores

* Lock file maintenance ([#32](https://github.com/kunalnagarco/action-cve/issues/32)) ([a069449](https://github.com/kunalnagarco/action-cve/commit/a0694497f279afcabc8d71c87045b5124333b7ff))

## [1.3.0](https://github.com/kunalnagarco/action-cve/compare/v1.2.2...v1.3.0) (2021-10-26)


### Features

* Amend the Slack WebHook validation ([#34](https://github.com/kunalnagarco/action-cve/issues/34)) ([4d8fa15](https://github.com/kunalnagarco/action-cve/commit/4d8fa15d9cc20941dc242f7366dd3c840b097dd0))

### [1.2.2](https://github.com/kunalnagarco/action-cve/compare/v1.2.1...v1.2.2) (2021-09-06)


### Bug Fixes

* Broken build due to try/catch setFailed ([d8855df](https://github.com/kunalnagarco/action-cve/commit/d8855df8f0ed1840125023ffda162fe6644e4315))

### [1.2.1](https://github.com/kunalnagarco/action-cve/compare/v1.2.0...v1.2.1) (2021-08-15)


### Chores

* Cleanup + Docs ([#22](https://github.com/kunalnagarco/action-cve/issues/22)) ([f1831b9](https://github.com/kunalnagarco/action-cve/commit/f1831b99962d5060a56208ea1badddfc7bfd4b94))

## [1.2.0](https://github.com/kunalnagarco/action-cve/compare/v1.1.0...v1.2.0) (2021-08-14)


### Features

* Send alerts to PagerDuty ([#20](https://github.com/kunalnagarco/action-cve/issues/20)) ([3c6283c](https://github.com/kunalnagarco/action-cve/commit/3c6283cf4b909acf8c339ed4f11ea47e673af7eb))

## [1.1.0](https://github.com/kunalnagarco/action-cve/compare/v1.0.5...v1.1.0) (2021-08-14)


### Features

* Validate Slack Webhook URL ([#18](https://github.com/kunalnagarco/action-cve/issues/18)) ([71c0afe](https://github.com/kunalnagarco/action-cve/commit/71c0afee6694806b657a29d4b8cd740cf5f8397f))

### [1.0.5](https://github.com/kunalnagarco/action-cve/compare/v1.0.4...v1.0.5) (2021-08-13)


### Bug Fixes

* ESLint + Add Count ([#16](https://github.com/kunalnagarco/action-cve/issues/16)) ([aa9491c](https://github.com/kunalnagarco/action-cve/commit/aa9491c021126e59ce0770fbe4c162ae01672d37))

### [1.0.4](https://github.com/kunalnagarco/action-cve/compare/v1.0.3...v1.0.4) (2021-08-13)


### Bug Fixes

* GitHub Token in dry-run ([74f18a8](https://github.com/kunalnagarco/action-cve/commit/74f18a8c5a126e6300ff9b45ccf69c80fc787eb4))

### [1.0.3](https://github.com/kunalnagarco/action-cve/compare/v1.0.2...v1.0.3) (2021-08-13)


### Chores

* Refactor code ([#13](https://github.com/kunalnagarco/action-cve/issues/13)) ([3e824c0](https://github.com/kunalnagarco/action-cve/commit/3e824c0ec5b65018c8e035a407ffd1b0bade33ab))

### [1.0.2](https://github.com/kunalnagarco/action-cve/compare/v1.0.1...v1.0.2) (2021-08-11)


### Bug Fixes

* Action name ([f304074](https://github.com/kunalnagarco/action-cve/commit/f3040746d0c05a2caea52d112e8e87b1093f4100))

### [1.0.1](https://github.com/kunalnagarco/action-cve/compare/v1.0.0...v1.0.1) (2021-08-11)


### Chores

* Update README ([66ef534](https://github.com/kunalnagarco/action-cve/commit/66ef534ef088fed378e4054128d48d651d737c0e))

## 1.0.0 (2021-08-11)


### Chores

* First Release ([1f7512f](https://github.com/kunalnagarco/action-cve/commit/1f7512fa48436e31df707c45c65e864f7fb612b0))
