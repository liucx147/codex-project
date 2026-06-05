# Showcase

skill-forge 已经在仓库内提供 3 个真实可运行的工作流示例，覆盖三类节点（`skill-call` / `llm-prompt` / `http-fetch`）的典型组合。

| 名称 | 节点数 | 输入 | 输出 | 示例目录 |
|------|--------|------|------|----------|
| hello-pipeline | 4 | URL | Markdown 报告 | [`examples/hello-pipeline/`](../examples/hello-pipeline/) |
| issue-triage | 4 | GitHub 仓库 | Triage 报告 | [`examples/issue-triage/`](../examples/issue-triage/) |
| release-notes | 4 | 仓库 + 起始日期 | Changelog | [`examples/release-notes/`](../examples/release-notes/) |

## 1. hello-pipeline — 一份网页 → 一份摘要

> 用户场景：Persona 1（产品经理 Amy）。看到一篇长博客或新闻，想快速生成"摘要 + 行动项"。

**流程**

```
fetch-page (http-fetch) -> summarize (llm-prompt) -> extract-actions (llm-prompt) -> format-report (skill-call)
```

**一键复现**

```sh
node examples/hello-pipeline/compile.mjs
MOCK_HTTP_BODY="<p>page body</p>" MOCK_LLM_BODY="- summary 1" \
  node examples/hello-pipeline/build/orchestrator/run.mjs
```

## 2. issue-triage — GitHub 仓库 → 周 triage 报告

> 用户场景：Persona 3（技术负责人 Carol）。每周一轮询团队仓库 open issues，输出 P0/P1/P2 标签的 triage。

**流程**

```
fetch-issues (http-fetch) -> summarize-themes (llm-prompt) -> categorize-severity (llm-prompt) -> format-triage (skill-call)
```

**一键复现**

```sh
node examples/issue-triage/compile.mjs
MOCK_HTTP_BODY='[]' MOCK_LLM_BODY='- theme: API errors' \
  node examples/issue-triage/build/orchestrator/run.mjs
```

> 真实使用需在 `compile.mjs` 之后给 orchestrator 设置 `GITHUB_TOKEN`（v1 留作 follow-up）。

## 3. release-notes — 仓库 commits → 标准化 changelog

> 用户场景：Persona 2（独立开发者 Ben）。每次发版前自动生成 changelog，免去手写。

**流程**

```
fetch-commits (http-fetch) -> group-by-area (llm-prompt) -> draft-notes (llm-prompt) -> format-changelog (skill-call)
```

**一键复现**

```sh
node examples/release-notes/compile.mjs
MOCK_HTTP_BODY='[]' MOCK_LLM_BODY='## Highlights' \
  node examples/release-notes/build/orchestrator/run.mjs
```

## 如何追加你自己的 Showcase

1. 在 `examples/<your-flow>/` 下放一份 `workflow.json`（参考任一现有示例）。
2. 复制 `examples/hello-pipeline/compile.mjs`（它是个 3 行的 wrapper）。
3. 跑 `node examples/<your-flow>/compile.mjs` 验证。
4. 在本文件加一行表格项。
5. 提 PR，CI 会自动跑 `npm test` + `npm run verify`。

## 后续（v1.x RFC）

- 在 README 直接嵌入每个示例的截图/录屏。
- 提供一个 `examples/index.html` 把 3 个工作流的执行结果并排展示。
- 把示例输出物托管到 GitHub Pages，便于外部传播。
