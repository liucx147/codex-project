# skill-forge

> 一个让非工程师也能在 Codex 中拼装并发布可复用 AI 工作流的低代码工具。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](#)
[![Codex Plugin](https://img.shields.io/badge/codex-plugin-blueviolet)](#)
[![Status: v0.1.0](https://img.shields.io/badge/status-beta-orange)](#)
[![Node >=22](https://img.shields.io/badge/node-%E2%89%A522-green)](#)
[English](README.en.md) · [快速开始](#快速开始) · [Showcase](docs/SHOWCASE.md) · [贡献](docs/CONTRIBUTING.md) · [路线图](docs/ROADMAP.md)

## 它在做什么

`skill-forge`（中文名"技能熔炉"）把"我要做一件事"翻译成 Codex 能直接执行的技能包：

```
   inputs  ---> [ fetch ] ---> [ summarize ] ---> [ categorize ] ---> [ report.md ] ---> output
                http-fetch     llm-prompt        llm-prompt          skill-call
```

- **写一份 `workflow.json`**，描述节点（`skill-call` / `llm-prompt` / `http-fetch`）和它们之间的连线。
- **运行 `compile.mjs`**，把它展开成 `build/skills/<id>/SKILL.md` 集合 + 一个 orchestrator。
- **在 Codex 里加载 orchestrator**，或直接 `node build/orchestrator/run.mjs` 跑。

## 仓库结构

```
.
|-- README.md / README.en.md   本文件 / English
|-- docs/                      设计文档、用户画像、Showcase、贡献指南、路线图
|-- .codex-plugin/             Codex 插件清单
|-- skills/                    技能定义（hello-world 起）
|-- examples/                  3 个真实可运行工作流示例
|-- scripts/                   本地校验与工具脚本
|-- tests/                     Node Test Runner 用例
`-- .github/                   Issue 模板与 CI
```

## Features

- **JSON 描述工作流**：用 `workflow.json` 取代手写 `SKILL.md`，非工程师也能维护。
- **三步编译**：单条命令把工作流展开为可被 Codex 加载的技能包 + orchestrator。
- **强校验链**：本地 `npm run verify` + CI 自动跑 `npm test`，错误指向具体文件。
- **零 SaaS 锁定**：纯本地工具 + 仓库协作，所有产物都在 `build/` 下可审计。
- **双语文档 + 贡献者友好**：从 PR 到首发 Showcase，每一步都有明确入口。

## 快速开始

### 1. 克隆与安装

```sh
git clone <your-fork-url> skill-forge
cd skill-forge
npm install
```

### 2. 验证插件骨架

```sh
npm run verify
```

期望：列出 `hello-world` 技能，以及 3 个示例的 orchestrator / 节点；输出 `All checks passed.`。

### 3. 跑通 hello-world

```sh
node skills/hello-world/run.mjs
# -> hello, skill
```

### 4. 编译并跑通一个示例工作流

```sh
node examples/hello-pipeline/compile.mjs
node examples/hello-pipeline/build/orchestrator/run.mjs
# (在 mock 模式下需要 MOCK_HTTP_BODY / MOCK_LLM_BODY)
```

### 5. 跑测试

```sh
npm test
```

期望：4 个测试全部通过，覆盖 schema 校验、编译产物、verify-load、orchestrator 端到端。

## Showcase

- **hello-pipeline** — 抓取一个网页 → 摘要 → 提取行动项 → 生成报告（[`examples/hello-pipeline/`](examples/hello-pipeline/)）
- **issue-triage** — 抓取 GitHub issues → 聚类主题 → 标 P0/P1/P2 → 渲染 triage 报告
- **release-notes** — 抓取 commits → 按领域分组 → 起草 changelog → 输出 Markdown

完整说明见 [docs/SHOWCASE.md](docs/SHOWCASE.md)。

## 文档索引

| 文档 | 用途 |
|------|------|
| [docs/POSITIONING.md](docs/POSITIONING.md) | 项目定位、为谁、差异 |
| [docs/PERSONAS.md](docs/PERSONAS.md) | 用户画像与对应 MVP 项 |
| [docs/COMPETITIVE-SCAN.md](docs/COMPETITIVE-SCAN.md) | 竞品横评 |
| [docs/MVP-SCOPE.md](docs/MVP-SCOPE.md) | v1 In/Out 范围 |
| [docs/SCHEMA.md](docs/SCHEMA.md) | skill / workflow schema 速查 + 编译图 |
| [docs/SHOWCASE.md](docs/SHOWCASE.md) | 示例与可演示场景 |
| [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) | 贡献指南（10 分钟上手） |
| [docs/ROADMAP.md](docs/ROADMAP.md) | v0.x / v1.0 / v1.x 路线图 |
| [docs/REPO-SETTINGS.md](docs/REPO-SETTINGS.md) | GitHub 仓库推荐设置 |
| [docs/RFC-TEMPLATE.md](docs/RFC-TEMPLATE.md) | 重大变更提案模板 |

## 贡献

欢迎以任何形式参与：

- 提 Issue（bug / feature / 提交新技能）。
- 提 PR（先看 [CONTRIBUTING.md](docs/CONTRIBUTING.md) 的 10 分钟上手路径）。
- 在 [Showcase](docs/SHOWCASE.md) 追加一个真实场景。

## 许可证

MIT —— 详见 `LICENSE`（v1 阶段补齐）。

---

**如果这个项目对你有帮助，欢迎 Star ⭐ —— 这是它被更多人发现的最直接方式。**