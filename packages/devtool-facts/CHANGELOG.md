# Changelog

## [0.6.0](https://github.com/promptex-ai/facts/compare/devtool-facts/v0.5.0...devtool-facts/v0.6.0) (2026-12-16)


### Added

* **wrangler:** 補 flagship 指令與 delete 缺 KV 權限時的結束碼 ([#93](https://github.com/promptex-ai/facts/issues/93)) ([398dc9b](https://github.com/promptex-ai/facts/commit/398dc9bcb44060ad4cb68093ae77442c460cb58b))
* **wrangler:** 補 wrangler delete 刪除 Worker 的行為 ([#97](https://github.com/promptex-ai/facts/issues/97)) ([dd29bae](https://github.com/promptex-ai/facts/commit/dd29baecf807a09d962776c551d7fe8a6b4ccca8))

## [0.5.0](https://github.com/promptex-ai/facts/compare/devtool-facts/v0.4.0...devtool-facts/v0.5.0) (2026-11-13)


### Added

* **service-facts:** 補 GitHub App installation token 的 github fact，devtool-facts 新增 octokit-auth-app component ([#80](https://github.com/promptex-ai/facts/issues/80)) ([59537a7](https://github.com/promptex-ai/facts/commit/59537a71d6b75e081f3bc67d81f44cab6031f635))


### Fixed

* **devtool-facts:** release-please 起始版號補 python 與 rust 不讀 initial-version 的例外 ([#82](https://github.com/promptex-ai/facts/issues/82)) ([bb33858](https://github.com/promptex-ai/facts/commit/bb338585ea59153ccea856180ff2b36f7c63326b))
* 倉庫位置改到 promptex-ai，著作權人改成 Promptex-AI ([#88](https://github.com/promptex-ai/facts/issues/88)) ([bab0960](https://github.com/promptex-ai/facts/commit/bab096026ff0fa95cb276c659dcb233e5be510d8))

## [0.4.0](https://github.com/carlos-space/facts/compare/devtool-facts/v0.3.0...devtool-facts/v0.4.0) (2026-10-29)


### Added

* **devtool-facts:** 新增 go 與 tart 兩個 component 的觀察來源 facts ([#67](https://github.com/carlos-space/facts/issues/67)) ([5c81219](https://github.com/carlos-space/facts/commit/5c81219b3f7663adc06cd78b950e010fbc561c44))
* **devtool-facts:** 補 go -C 切換目錄的 go fact ([#69](https://github.com/carlos-space/facts/issues/69)) ([dacc5dc](https://github.com/carlos-space/facts/commit/dacc5dc7a8a4bef4fccb6d1a5c347f3b48dd09bb))
* **devtool-facts:** 補 go list -deps、-f 欄位與 _test.go 的 go facts ([#68](https://github.com/carlos-space/facts/issues/68)) ([0fd22c8](https://github.com/carlos-space/facts/commit/0fd22c82f1a4b3ecba5a5449d215d3bbe0d1690f))

## [0.3.0](https://github.com/carlos-space/facts/compare/devtool-facts/v0.2.0...devtool-facts/v0.3.0) (2026-10-28)


### Added

* **devtool-facts:** 補 release-please 發版 PR 分支被強制覆寫的實測 fact ([#63](https://github.com/carlos-space/facts/issues/63)) ([d8f55b2](https://github.com/carlos-space/facts/commit/d8f55b2b8240c8b0b194ee5a8e86082fe6e43519))

## [0.2.0](https://github.com/carlos-space/facts/compare/devtool-facts/v0.1.0...devtool-facts/v0.2.0) (2026-10-28)


### Added

* **devtool-facts:** 補 release-please 觸發發版的 commit 類型 ([#59](https://github.com/carlos-space/facts/issues/59)) ([73751ea](https://github.com/carlos-space/facts/commit/73751ea5876f64b9dde9b9de4312a2c7c5df5224))

## 0.1.0 (2026-10-28)


### Added

* **facts:** 將 platform-facts 拆成 21 個 component 套件與 5 個匯總套件 ([#52](https://github.com/carlos-space/facts/issues/52)) ([ff59e0a](https://github.com/carlos-space/facts/commit/ff59e0a2f5847a33548eca26e910849df4515517))
