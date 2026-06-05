# 技能与工作流 Schema

本文件说明 skill-forge 的核心形式语言：**一份 `workflow.json` 怎么变成一组可被 Codex 加载的 `SKILL.md`**。

## 文件位置

- 技能 frontmatter schema：`docs/schemas/skill.schema.json`
- 工作流 schema：`docs/schemas/workflow.schema.json`

## 两个 schema 的关系

| 维度 | `skill.schema.json` | `workflow.schema.json` |
|------|---------------------|------------------------|
| 校验对象 | 单一 `SKILL.md` 的 YAML frontmatter | 单一 `workflow.json` |
| 必填字段 | `name`、`description` | `name`、`description`、`nodes` |
| 节点类型约束 | （无） | `skill-call` / `llm-prompt` / `http-fetch` 三选一 |
| 用途 | 校验人工 / 编译产物的 SKILL.md | 校验用户编写的 workflow.json |

## 节点类型速查

| 类型 | `config` 关键字段 | 运行行为 |
|------|-------------------|----------|
| `skill-call` | `skill`、`inputs` | 进程内 spawn 另一份 `SKILL.md` 对应的 `run.mjs` |
| `llm-prompt` | `prompt`、`model` | 构造 prompt；测试中可由 `MOCK_LLM_BODY` 短路 |
| `http-fetch` | `url`、`method`、`headers`、`body` | 发起 HTTP；测试中可由 `MOCK_HTTP_BODY` 短路 |

## 三步上手

按以下 3 步走，第二个工作流就能跑出来：

1. **复制 `examples/hello-pipeline/workflow.json`** 到 `examples/<my-workflow>/workflow.json`。
2. **改 `nodes` 与 `edges`**——保持每个 `id` kebab-case、每个节点 `type` 三选一。
3. **跑 `node examples/<my-workflow>/compile.mjs`**，然后用 `node build/orchestrator/run.mjs` 试跑。

## 编译管线

下面的 mermaid 图展示了 `workflow.json` 是如何被展开成多个 `SKILL.md` + 一个 orchestrator 的：

```mermaid
graph LR
  A[workflow.json] --> B[compile.mjs]
  B --> C1[build/skills/fetch-page/SKILL.md]
  B --> C2[build/skills/summarize/SKILL.md]
  B --> C3[build/skills/extract-actions/SKILL.md]
  B --> C4[build/skills/format-report/SKILL.md]
  B --> D[build/orchestrator/SKILL.md]
  B --> E[build/orchestrator/run.mjs]
  B --> F[build/orchestrator/workflow.json]
  D --> G[Codex 加载]
  E --> G
  G --> H[拓扑排序执行]
  H --> I[http-fetch / llm-prompt / skill-call]
  I --> J[每个节点 stdout 输出]
```

## 编译产物的内部契约

`verify-load.mjs` 在 Step 3 之后会做以下交叉校验：

- 每个 `node.id` 必须有对应的 `build/skills/<id>/SKILL.md`。
- orchestrator 的 `run.mjs` 必须存在且引用 `build/orchestrator/workflow.json`。
- 任意 `edge.from` 或 `edge.to` 必须在 `nodes` 中存在（否则 `compile.mjs` 自身就会抛错）。

## 校验命令

```sh
# schema 校验
npx ajv validate -s docs/schemas/workflow.schema.json -d examples/hello-pipeline/workflow.json

# 本地加载校验
npm run verify
```

## 不在 v1 范围

- 工作流的 dry-run / cost estimation 节点
- 节点配置中的模板插值（`{{nodes.x.output}}` 仅在文本中保留为占位符）
- 自动从历史运行结果反推 `workflow.json`（属于 v1.x RFC）
