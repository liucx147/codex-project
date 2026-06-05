---
name: feedback-digest
description: Aggregate the past week'"'"'s issues and PRs, group by label, suggest themes, and emit a Markdown digest under docs/digests/. Manual review is required before any further action.
allowed-tools: [node, github-api]
---

# feedback-digest

Step 5 of the skill-forge plan: close the feedback loop by turning the week'"'"'s GitHub activity into a reviewable digest.

## Inputs

| Env var | Required | Default | Purpose |
|---------|----------|---------|---------|
| `MOCK_FEEDBACK` | no | unset | When `1`, reads from `tests/fixtures/issues.json` instead of GitHub. |
| `GITHUB_TOKEN` | real mode | unset | Required when `MOCK_FEEDBACK!=1`. |
| `GITHUB_REPOSITORY` | real mode | unset | e.g. `octocat/skill-forge`. |
| `SINCE` | no | 7 days ago | ISO date override. |

## Outputs

- `docs/digests/YYYY-Www.md` — a Markdown digest with linked issues and PRs.

## How to run

```sh
# Mock (no token, fixture data)
MOCK_FEEDBACK=1 node skills/feedback-digest/run.mjs

# Real
GITHUB_TOKEN=ghp_xxx GITHUB_REPOSITORY=octocat/skill-forge node skills/feedback-digest/run.mjs
```

## Policy

See `docs/AUTOMATION-POLICY.md`. In short: this skill **only writes new files and opens a new issue** — it never closes issues, merges PRs, or modifies the source tree.