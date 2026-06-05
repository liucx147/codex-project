# 仓库设置建议

本文件是 v1.0 上线时 GitHub 仓库需要配置的清单，便于第一次 release 时一次性就位。

## 基本信息（Settings → General）

| 字段 | 推荐值 |
|------|--------|
| Repository name | `skill-forge` |
| Description | `A low-code tool that lets non-engineers compose and ship reusable AI workflows in Codex.` |
| Website | （v1.x release 后填入 GitHub Pages URL） |
| Topics | `codex`, `codex-skills`, `low-code`, `ai-workflow`, `skills-plugin`, `cli`, `nodejs` |

> Topics 至少 5 个，上限 20 个。

## 分支保护（Settings → Branches）

针对 `main`：

- [x] Require a pull request before merging
- [x] Require approvals: 1
- [x] Dismiss stale pull request approvals when new commits are pushed
- [x] Require status checks to pass before merging
  - 必选 check：`verify` (来自 `.github/workflows/ci.yml`)
  - 必选 check：`test` (来自 `.github/workflows/ci.yml`)
- [x] Require conversation resolution before merging
- [x] Do not allow bypassing the above settings

## Labels（Settings → Labels）

| 名称 | 颜色 | 用途 |
|------|------|------|
| `bug` | `#d73a4a` | 缺陷 |
| `feature` | `#a2eeef` | 新功能 / RFC |
| `skill-submission` | `#7057ff` | 新技能提案 |
| `docs` | `#0075ca` | 仅文档改动 |
| `good first issue` | `#7057ff` | 适合新贡献者 |
| `help wanted` | `#008672` | 维护者欢迎接手 |
| `wontfix` | `#ffffff` | 明确不修 |
| `duplicate` | `#cfd3d7` | 与已有 Issue 重复 |

## Discussions

- 启用 Discussions（Settings → General → Features）。
- 分类建议：`Announcements` / `Show and tell` / `Q&A` / `RFC` / `Help`。

## Pages（v1.x）

v1.0 阶段不开 Pages，v1.x 把 `docs/SHOWCASE.md` 渲染为静态页。

## Sponsors / Funding（可选）

v1.0 阶段不上 Funding 文件。v1.x 视情况补 `FUNDING.yml`。

## 上线 Checklist（v1.0 GA 之前）

- [ ] `LICENSE` 文件已提交（MIT）
- [ ] `CODE_OF_CONDUCT.md` 已提交（Contributor Covenant v2.1）
- [ ] `SECURITY.md` 已提交（含安全报告邮箱）
- [ ] 至少 3 个 Showcase 示例均可一键复现
- [ ] `npm run verify && npm test` 在最新 Node LTS 上全绿
- [ ] 仓库设置按上表配齐
