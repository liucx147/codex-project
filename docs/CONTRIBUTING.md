# 贡献指南

10 分钟内完成第一次贡献。

## TL;DR

```sh
git clone <your-fork-url> skill-forge
cd skill-forge
npm install
npm run verify            # OK -> 看到 hello-world + 3 个 orchestrator
npm test                  # OK -> 4/4 tests pass
```

> 以上两步全绿即可进入下面的"如何新增一个技能"或"如何新增一个工作流示例"。

## 如何新增一个技能

适用场景：你要为 skill-forge 自身加一个可被 Codex 加载的技能（比如 `code-review`）。

1. 在 `skills/<your-skill>/` 下创建：
   - `SKILL.md` — 含合规 YAML frontmatter（`name`、`description`、`allowed-tools`），参考 `skills/hello-world/SKILL.md`。
   - `run.mjs`（可选）— 被 `SKILL.md` 引用的入口脚本。
2. 跑 `npm run verify` — 你的技能会出现在 `Discovered N skill(s)` 列表中。
3. 跑 `npm test` — 确保没破坏现有端到端。
4. 提 PR，CI 会重复上述两步。

## 如何新增一个工作流示例

适用场景：你要给仓库的 `examples/` 目录加一个新的可运行工作流。

1. 复制 `examples/hello-pipeline/` 整目录到 `examples/<your-flow>/`。
2. 修改 `examples/<your-flow>/workflow.json`：
   - 保持 `name`、`description`、`version` 必填。
   - 至少 4 个 `nodes`，且 `type` 覆盖 `skill-call` / `llm-prompt` / `http-fetch` 三类。
3. （可选）替换 `examples/<your-flow>/compile.mjs` —— 但它通常只需要 3 行 wrapper，无需修改。
4. 跑：
   ```sh
   node examples/<your-flow>/compile.mjs
   MOCK_HTTP_BODY=x MOCK_LLM_BODY=y node examples/<your-flow>/build/orchestrator/run.mjs
   ```
5. 在 `docs/SHOWCASE.md` 的表格里加一行。
6. 跑 `npm test`，CI 会接管后续验证。

## 如何提一个 Issue

- **bug**：用 `.github/ISSUE_TEMPLATE/bug.yml`，附上 `npm run verify` 的输出和 Node 版本。
- **feature / RFC**：用 `.github/ISSUE_TEMPLATE/feature.yml`，说明"用户能做什么"和"为什么"。
- **新增技能**：用 `.github/ISSUE_TEMPLATE/skill-submission.yml`，附上 SKILL.md 草案。

## PR 流程

1. 从 `main` 拉新分支：`git checkout -b feat/<short-name>`。
2. 本地跑 `npm run verify && npm test`，确保通过。
3. 在 PR 描述里引用对应 Issue（`Closes #123`）。
4. CI 会自动跑 `verify` 与 `test`，并在失败时指向具体文件。
5. 维护者 review 后合入 `main`，CI 会自动 tag。

## 风格与约定

- 代码用 ESM（`type: module`），Node ≥ 22。
- 提交信息格式：`type(scope): subject`（例：`feat(examples): add doc-summary workflow`）。
- 文件名：kebab-case；目录名：kebab-case。
- 新增依赖前先开 RFC。Step 2 之前只允许 `ajv` 作为 runtime dep。
- 不要提交 `node_modules/`、`build/`、`*.log`。

## 不在贡献范围

- 引入可视化低代码画布（属于 v1.x RFC）。
- 引入新的节点类型（v1 仅 3 类；扩展请先在 Issue 讨论）。
- 把工作流执行后端换成 SaaS（v1 严格本地）。
