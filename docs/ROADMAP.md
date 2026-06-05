# 路线图

本文档按时间分三个阶段组织，每个阶段 ≤ 5 个 bullet。所有"v1.0 之前"的项目要么**已完成**（在 v0.x 列），要么**明确在 v1.0 in-scope**（在 v1.0 列）。超出 v1.0 的项进入 v1.x。

## v0.x（已完成 / 在做）

- [x] 项目定位、用户画像、竞品扫描、MVP 范围（[docs/MVP-SCOPE.md](MVP-SCOPE.md)）
- [x] Codex 插件骨架 + hello-world 技能（Step 2）
- [x] 共享工作流编译器 + 端到端测试（Step 3）
- [x] 3 个可运行工作流示例（hello-pipeline / issue-triage / release-notes）
- [ ] 第一次外部 PR 合入（v0.x 收尾动作）

## v1.0（v1 必须交付，全部来自 [docs/MVP-SCOPE.md](MVP-SCOPE.md) 的 In 列表）

- [ ] M1：用户在 `workflow.json` 描述 ≥ 4 节点、覆盖三类节点
- [ ] M2：运行 `compile.mjs` 编译为可被 Codex 加载的技能包
- [ ] M3：本地按序执行编译产物并看到节点级输入/输出
- [ ] M4：`examples/` 至少 3 个真实可运行示例
- [ ] M5：`scripts/verify-load.mjs` 递归校验 plugin.json 与所有 SKILL.md
- [ ] M6：PR CI 跑 `npm run verify` 与 `npm test`，失败指明文件
- [ ] M7：双语文档 + 贡献者入门指南（10 分钟路径）

## v1.x（v1 之后 RFC，先讨论再排期）

- [ ] `feedback-digest` 技能 + 周度 digest（[Step 5 计划](#)）
- [ ] 节点模板插值真正执行（`{{nodes.x.output}}`）
- [ ] workflow.json 的 dry-run / cost estimation
- [ ] 贡献者 PR 模板 + 自动 changelog 生成
- [ ] 可视化低代码画布的可行性 RFC（先出 [docs/RFC-TEMPLATE.md](RFC-TEMPLATE.md) 草案）

## 不在路线图内（明确不做 / 留作外部生态）

- 取代 LangChain / LlamaIndex 等代码优先框架。
- 商业 SaaS 工作流调度平台。
- 多租户权限与计费。
- 模型微调 / 训练相关节点。

## 如何影响路线图

- 在 Issue 引用本文件并 `@maintainer` 提出调整。
- 重大变更请用 [docs/RFC-TEMPLATE.md](RFC-TEMPLATE.md) 起 RFC。
