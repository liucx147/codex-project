# skill-forge

> 涓€涓闈炲伐绋嬪笀涔熻兘鍦?Codex 涓嫾瑁呭苟鍙戝竷鍙鐢?AI 宸ヤ綔娴佺殑浣庝唬鐮佸伐鍏枫€?
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](#)
[![Codex Plugin](https://img.shields.io/badge/codex-plugin-blueviolet)](#)
[![Status: v0.1.0](https://img.shields.io/badge/status-beta-orange)](#)
[![Node >=22](https://img.shields.io/badge/node-%E2%89%A522-green)](#)
[English](README.en.md) 路 [蹇€熷紑濮媇(#蹇€熷紑濮? 路 [Showcase](docs/SHOWCASE.md) 路 [璐＄尞](docs/CONTRIBUTING.md) 路 [璺嚎鍥綸(docs/ROADMAP.md)

## 瀹冨湪鍋氫粈涔?
`skill-forge`锛堜腑鏂囧悕"鎶€鑳界啍鐐?锛夋妸"鎴戣鍋氫竴浠朵簨"缈昏瘧鎴?Codex 鑳界洿鎺ユ墽琛岀殑鎶€鑳藉寘锛?
```
   inputs  ---> [ fetch ] ---> [ summarize ] ---> [ categorize ] ---> [ report.md ] ---> output
                http-fetch     llm-prompt        llm-prompt          skill-call
```

- **鍐欎竴浠?`workflow.json`**锛屾弿杩拌妭鐐癸紙`skill-call` / `llm-prompt` / `http-fetch`锛夊拰瀹冧滑涔嬮棿鐨勮繛绾裤€?- **杩愯 `compile.mjs`**锛屾妸瀹冨睍寮€鎴?`build/skills/<id>/SKILL.md` 闆嗗悎 + 涓€涓?orchestrator銆?- **鍦?Codex 閲屽姞杞?orchestrator**锛屾垨鐩存帴 `node build/orchestrator/run.mjs` 璺戙€?
## 浠撳簱缁撴瀯

```
.
|-- README.md / README.en.md   鏈枃浠?/ English
|-- docs/                      璁捐鏂囨。銆佺敤鎴风敾鍍忋€丼howcase銆佽础鐚寚鍗椼€佽矾绾垮浘
|-- .codex-plugin/             Codex 鎻掍欢娓呭崟
|-- skills/                    鎶€鑳藉畾涔夛紙hello-world 璧凤級
|-- examples/                  3 涓湡瀹炲彲杩愯宸ヤ綔娴佺ず渚?|-- scripts/                   鏈湴鏍￠獙涓庡伐鍏疯剼鏈?|-- tests/                     Node Test Runner 鐢ㄤ緥
`-- .github/                   Issue 妯℃澘涓?CI
```

## Features

- **JSON 鎻忚堪宸ヤ綔娴?*锛氱敤 `workflow.json` 鍙栦唬鎵嬪啓 `SKILL.md`锛岄潪宸ョ▼甯堜篃鑳界淮鎶ゃ€?- **涓夋缂栬瘧**锛氬崟鏉″懡浠ゆ妸宸ヤ綔娴佸睍寮€涓哄彲琚?Codex 鍔犺浇鐨勬妧鑳藉寘 + orchestrator銆?- **寮烘牎楠岄摼**锛氭湰鍦?`npm run verify` + CI 鑷姩璺?`npm test`锛岄敊璇寚鍚戝叿浣撴枃浠躲€?- **闆?SaaS 閿佸畾**锛氱函鏈湴宸ュ叿 + 浠撳簱鍗忎綔锛屾墍鏈変骇鐗╅兘鍦?`build/` 涓嬪彲瀹¤銆?- **鍙岃鏂囨。 + 璐＄尞鑰呭弸濂?*锛氫粠 PR 鍒伴鍙?Showcase锛屾瘡涓€姝ラ兘鏈夋槑纭叆鍙ｃ€?
## 蹇€熷紑濮?
### 1. 鍏嬮殕涓庡畨瑁?
```sh
git clone <your-fork-url> skill-forge
cd skill-forge
npm install
```

### 2. 楠岃瘉鎻掍欢楠ㄦ灦

```sh
npm run verify
```

鏈熸湜锛氬垪鍑?`hello-world` 鎶€鑳斤紝浠ュ強 3 涓ず渚嬬殑 orchestrator / 鑺傜偣锛涜緭鍑?`All checks passed.`銆?
### 3. 璺戦€?hello-world

```sh
node skills/hello-world/run.mjs
# -> hello, skill
```

### 4. 缂栬瘧骞惰窇閫氫竴涓ず渚嬪伐浣滄祦

```sh
node examples/hello-pipeline/compile.mjs
node examples/hello-pipeline/build/orchestrator/run.mjs
# (鍦?mock 妯″紡涓嬮渶瑕?MOCK_HTTP_BODY / MOCK_LLM_BODY)
```

### 5. 璺戞祴璇?
```sh
npm test
```

鏈熸湜锛? 涓祴璇曞叏閮ㄩ€氳繃锛岃鐩?schema 鏍￠獙銆佺紪璇戜骇鐗┿€乿erify-load銆乷rchestrator 绔埌绔€?
## Showcase

- **hello-pipeline** 鈥?鎶撳彇涓€涓綉椤?鈫?鎽樿 鈫?鎻愬彇琛屽姩椤?鈫?鐢熸垚鎶ュ憡锛圼`examples/hello-pipeline/`](examples/hello-pipeline/)锛?- **issue-triage** 鈥?鎶撳彇 GitHub issues 鈫?鑱氱被涓婚 鈫?鏍?P0/P1/P2 鈫?娓叉煋 triage 鎶ュ憡
- **release-notes** 鈥?鎶撳彇 commits 鈫?鎸夐鍩熷垎缁?鈫?璧疯崏 changelog 鈫?杈撳嚭 Markdown

瀹屾暣璇存槑瑙?[docs/SHOWCASE.md](docs/SHOWCASE.md)銆?
## 鏂囨。绱㈠紩

| 鏂囨。 | 鐢ㄩ€?|
|------|------|
| [docs/POSITIONING.md](docs/POSITIONING.md) | 椤圭洰瀹氫綅銆佷负璋併€佸樊寮?|
| [docs/PERSONAS.md](docs/PERSONAS.md) | 鐢ㄦ埛鐢诲儚涓庡搴?MVP 椤?|
| [docs/COMPETITIVE-SCAN.md](docs/COMPETITIVE-SCAN.md) | 绔炲搧妯瘎 |
| [docs/MVP-SCOPE.md](docs/MVP-SCOPE.md) | v1 In/Out 鑼冨洿 |
| [docs/SCHEMA.md](docs/SCHEMA.md) | skill / workflow schema 閫熸煡 + 缂栬瘧鍥?|
| [docs/SHOWCASE.md](docs/SHOWCASE.md) | 绀轰緥涓庡彲婕旂ず鍦烘櫙 |
| [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) | 璐＄尞鎸囧崡锛?0 鍒嗛挓涓婃墜锛?|
| [docs/ROADMAP.md](docs/ROADMAP.md) | v0.x / v1.0 / v1.x 璺嚎鍥?|
| [docs/REPO-SETTINGS.md](docs/REPO-SETTINGS.md) | GitHub 浠撳簱鎺ㄨ崘璁剧疆 |
| [docs/RFC-TEMPLATE.md](docs/RFC-TEMPLATE.md) | 閲嶅ぇ鍙樻洿鎻愭妯℃澘 |

## 璐＄尞

娆㈣繋浠ヤ换浣曞舰寮忓弬涓庯細

- 鎻?Issue锛坆ug / feature / 鎻愪氦鏂版妧鑳斤級銆?- 鎻?PR锛堝厛鐪?[CONTRIBUTING.md](docs/CONTRIBUTING.md) 鐨?10 鍒嗛挓涓婃墜璺緞锛夈€?- 鍦?[Showcase](docs/SHOWCASE.md) 杩藉姞涓€涓湡瀹炲満鏅€?
## 璁稿彲璇?
MIT 鈥斺€?璇﹁ `LICENSE`锛坴1 闃舵琛ラ綈锛夈€

---\n
**如果这个项目对你有帮助，欢迎 Star ⭐ —— 这是它被更多人发现的最直接方式。**
