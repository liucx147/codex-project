# 自动化策略（Automation Policy）

本文档声明 skill-forge 项目中 AI（包括 Codex 本身）**可以**做什么、**不可以**做什么。
适用于所有自动任务：周度 digest、PR review、CI 中的代码生成等。

## 原则

1. **AI 是提议者，不是决策者。** 任何对外可见的副作用（合 PR、关 issue、删文件）必须经人类 review。
2. **可追溯。** AI 的每条输出都必须能链接到具体输入（issue、PR、commit、提示词）。
3. **可回退。** AI 的所有写入都必须在 git 历史中可被 `git revert` 撤销。

## AI 可以做的事

- 在 `docs/digests/YYYY-Www.md` 下写入新文件
- 打开带有 `weekly-digest` / `ai-drafted` label 的 issue
- 在 issue / PR 上贴评论，引用具体链接
- 在 CI 中跑测试与校验
- 起草 RFC（以 `docs/RFC-TEMPLATE.md` 为模板），并在 PR 中标记 `[ai-drafted]`
- 用 `MOCK_*` 环境变量在测试中短路外部调用

## AI 不可做的事

> 清单必须保持 >= 3 条；新增"不可做"事项请通过 RFC 流程。

1. **自动合并 PR。** 任何 `git merge` / `gh pr merge` 都必须由人类按"Approve + Merge"按钮触发。
2. **自动关闭 issue。** AI 可以标记 `ai-resolved` 建议，但**不能**直接 `Close` / `Reopen`。
3. **自动发版。** `git tag`、`gh release create`、上传制品到 registry —— 一律需要人类触发。
4. **修改 `LICENSE` / `SECURITY.md` / 报告邮箱。** 这些文件只接受 RFC 流程的改动。
5. **修改历史。** `git rebase`、`git push --force`、`git filter-repo` 永远由人类操作。
6. **写入 `node_modules/`、`build/`、`.env`。** 任何脚本写入这些路径都视为事故。
7. **跨账户合并。** AI 不能在不同 GitHub 身份之间搬运 PR 或重新指派 reviewer。

## 数据使用

- 周度 digest **仅**调用 GitHub 公开 API（`/repos/:owner/:repo/issues`、`/pulls`）。
- **不**抓取用户邮箱、IP、UA 等隐私字段；只取 `login`、`title`、`labels`、`created_at`、`html_url`。
- **不**调用任何第三方埋点 / 分析服务。
- **不**把 issue / PR 内容发到任何模型 API，**除非**用户主动在 `feedback-digest` 的 RFC 中同意。

## 周度 digest 的去重规则

`weekly-digest.yml` 在创建新 issue 之前必须：

1. 计算 `WEEK = $(date -u +%G-W%V)`。
2. 用 `gh issue list --state open --search "Weekly digest: $WEEK in:title"` 查重。
3. 仅当 `existing_open == 0` 时才创建新 issue；已存在则跳过并在 workflow 日志中记录。

这样可以保证：

- 重新触发（`workflow_dispatch`）不会重复创建 issue。
- 周一失败后周二重跑，同一周只会有一份 issue。

## 违反本策略怎么办

- 立刻在 `#security` 频道（或私下）报告 maintainer。
- 涉及的 workflow / 脚本立刻禁用（`.github/workflows/<name>.yml` 改名加 `.disabled`）。
- 通过 RFC 复盘，更新本文件。

## 变更本文件

- 任何修改都必须通过 PR + 至少 1 名 maintainer 的 review。
- 在 PR 描述里引用对应的 RFC（`docs/RFC-TEMPLATE.md`）。
