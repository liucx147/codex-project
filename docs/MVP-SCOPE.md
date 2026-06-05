# MVP 范围（v1）

v1 范围是后续每一步的验收基准。任何"超出 In 范围"的需求应先回到本文件讨论。

## In（v1 必须交付，≤ 7 项）

每条都以"用户能……"开头，描述可观察的用户行为。

| 编号 | 验收语句（用户视角） |
|------|---------------------|
| M1 | 用户能在一份 `workflow.json` 中描述一个至少 4 节点的工作流，并覆盖 `skill-call` / `llm-prompt` / `http-fetch` 三类节点。 |
| M2 | 用户能运行 `compile.mjs` 把 `workflow.json` 编译为可被 Codex 加载的 `SKILL.md` 集合与一个 orchestrator。 |
| M3 | 用户能在本地按序执行编译产物，并看到每个节点的输入、输出与最终结果。 |
| M4 | 用户能在 `examples/` 目录找到至少 3 个真实可运行的示例工作流，覆盖三类节点的典型用法。 |
| M5 | 用户能运行 `scripts/verify-load.mjs` 在本地递归校验 `plugin.json` 与所有 `SKILL.md` 的 frontmatter。 |
| M6 | 用户能在提交 PR 时由 CI 自动跑 `npm run verify` 与 `node --test tests/`，并在失败时拿到具体错误文件与原因。 |
| M7 | 用户能从 README、CONTRIBUTING、SHOWCASE、ROADMAP 四个文档获得中英双语支持与一条 ≤ 10 分钟的上手路径。 |

> 约束：In 项数 ≤ 7，已达上限。任何新需求必须先在 v0.x backlog 中排队。

## Out（v1 明确不做）

- 可视化低代码画布（UI / 拖拽）
- 模型微调 / 训练相关节点
- 远程工作流调度 / SaaS 运行平台
- 多租户权限系统
- 与 LangChain / LlamaIndex 的双向节点互转
- 自动从自然语言生成 `workflow.json`
- 复杂错误恢复 / 重试编排（v1 仅支持"失败即停"）

## 验收口径

| 项 | 在哪一步验证 | 验证方式 |
|----|-------------|---------|
| M1 | Step 3 | `examples/hello-pipeline/workflow.json` 节点 ≥ 4 且三类节点齐全 |
| M2 | Step 3 | `node compile.mjs` 生成 `build/` 下文件数 = 节点数 + 1 |
| M3 | Step 3 | `node --test tests/workflow.test.mjs` 端到端通过 |
| M4 | Step 4 | `docs/SHOWCASE.md` 列出 ≥ 3 个示例，每例可一键复现 |
| M5 | Step 2 | `node scripts/verify-load.mjs` 退出码 0，输出至少 1 个技能 |
| M6 | Step 4 | CI 在故意写错的 PR 上失败并指明错误文件 |
| M7 | Step 4 | 双语 README 完整、`CONTRIBUTING.md` 给出 10 分钟上手路径 |
