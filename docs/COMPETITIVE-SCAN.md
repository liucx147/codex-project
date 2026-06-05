# 竞品扫描

v0.0.1 阶段的横向对比，用于校准 skill-forge 的定位边界。

## 对比表

| 项目 | 聚焦 AI Skills | 低代码描述 | 多步工作流 | 原生 Codex | 备注 |
|------|----------------|------------|------------|------------|------|
| LangChain | 部分（链 / Agent） | 否 | 是 | 否 | 代码优先，学习曲线高 |
| LlamaIndex | 部分（RAG） | 否 | 部分 | 否 | 数据接入与检索为主 |
| Flowise | 部分 | 是（拖拽画布） | 是 | 否 | LangChain 的低代码封装 |
| n8n | 否 | 是 | 是 | 否 | 通用自动化，AI 节点弱 |
| Zapier | 否 | 是 | 是 | 否 | SaaS 为主，封闭生态 |
| Make（原 Integromat） | 否 | 是 | 是 | 否 | 可视化编排，无 AI 中心 |
| smol-developer | 否 | 否 | 否 | 否 | 单代理代码生成 |
| gpt-engineer | 否 | 否 | 否 | 否 | 一次性项目生成 |
| AutoGen | 部分 | 否 | 是 | 否 | 多代理协作框架 |

## 我们的相对优势

1. **唯一原生对接 Codex Skills 体系**——编译产物就是真正的 `SKILL.md`，可被 Codex 直接加载。
2. **AI 技能为第一公民**——`n8n / Zapier` 把 AI 当作节点之一，skill-forge 把"调用模型"放在工作流中心。
3. **工作流即产物、产物即 PR**——一次编写、多人复用、在 GitHub 上自然流通。
4. **零 SaaS 锁定**——纯本地工具 + 仓库协作，与开源生态一致。
5. **不与 LangChain / LlamaIndex 正面竞争**——它们解决"如何用代码构建 AI 应用"，我们解决"如何让业务人员拼装 AI 工作流"。

## 我们的相对劣势（与 v1 范围一并承认）

- 生态规模远小于 LangChain / n8n。
- 节点类型起步少（v1 仅 3 类：`skill-call` / `llm-prompt` / `http-fetch`）。
- 无可视化画布，v1 只能用 JSON + CLI。

这些劣势已被 `docs/MVP-SCOPE.md` 中"Out"项明示，不在 v1 解决范围。
