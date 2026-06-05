# skill-forge

> A low-code tool that lets non-engineers compose and ship reusable AI workflows in Codex.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](#)
[![Codex Plugin](https://img.shields.io/badge/codex-plugin-blueviolet)](#)
[![Status: v0.1.0](https://img.shields.io/badge/status-beta-orange)](#)
[![Node >=22](https://img.shields.io/badge/node-%E2%89%A522-green)](#)
[中文](README.md) · [Quick Start](#quick-start) · [Showcase](docs/SHOWCASE.md) · [Contributing](docs/CONTRIBUTING.md) · [Roadmap](docs/ROADMAP.md)

## What it does

`skill-forge` turns "I want to do X" into a Codex-loadable skill bundle:

```
   inputs  ---> [ fetch ] ---> [ summarize ] ---> [ categorize ] ---> [ report.md ] ---> output
                http-fetch     llm-prompt        llm-prompt          skill-call
```

- **Author a `workflow.json`** describing nodes (`skill-call` / `llm-prompt` / `http-fetch`) and the edges between them.
- **Run `compile.mjs`** to expand it into `build/skills/<id>/SKILL.md` plus a single orchestrator.
- **Load the orchestrator in Codex**, or just `node build/orchestrator/run.mjs`.

## Repository layout

```
.
|-- README.md / README.en.md   this file / English
|-- docs/                      design docs, personas, showcase, contributing, roadmap
|-- .codex-plugin/             Codex plugin manifest
|-- skills/                    skill definitions (hello-world)
|-- examples/                  3 runnable workflow examples
|-- scripts/                   local verifier and tooling
|-- tests/                     Node Test Runner tests
`-- .github/                   issue templates + CI
```

## Features

- **Workflows as JSON** — replace hand-written `SKILL.md` with a single `workflow.json` that non-engineers can maintain.
- **Three-step compile** — one command expands a workflow into a Codex-loadable bundle plus orchestrator.
- **Strong validation chain** — local `npm run verify` plus CI `npm test`; failures point to a specific file.
- **Zero SaaS lock-in** — pure local tool, repository-driven, every artifact in `build/` is auditable.
- **Bilingual docs, contributor-friendly** — every step from PR to first showcase has a clear entry point.

## Quick start

### 1. Clone and install

```sh
git clone <your-fork-url> skill-forge
cd skill-forge
npm install
```

### 2. Verify the plugin skeleton

```sh
npm run verify
```

Expected: lists `hello-world` plus the 3 example orchestrators and their nodes, ending with `All checks passed.`.

### 3. Run hello-world

```sh
node skills/hello-world/run.mjs
# -> hello, skill
```

### 4. Compile and run an example workflow

```sh
node examples/hello-pipeline/compile.mjs
node examples/hello-pipeline/build/orchestrator/run.mjs
# In mock mode, set MOCK_HTTP_BODY / MOCK_LLM_BODY
```

### 5. Run the test suite

```sh
npm test
```

Expected: 4 tests pass — schema validation, compile output, verify-load, and orchestrator end-to-end.

## Showcase

- **hello-pipeline** — fetch a page → summarize → extract action items → render a report ([`examples/hello-pipeline/`](examples/hello-pipeline/))
- **issue-triage** — fetch GitHub issues → cluster themes → label P0/P1/P2 → render a triage report
- **release-notes** — fetch commits → group by area → draft changelog → output Markdown

See [docs/SHOWCASE.md](docs/SHOWCASE.md) for the full list.

## Documentation

| Doc | Purpose |
|-----|---------|
| [docs/POSITIONING.md](docs/POSITIONING.md) | Positioning, target users, differentiators |
| [docs/PERSONAS.md](docs/PERSONAS.md) | Personas and the MVP items they map to |
| [docs/COMPETITIVE-SCAN.md](docs/COMPETITIVE-SCAN.md) | Competitive scan |
| [docs/MVP-SCOPE.md](docs/MVP-SCOPE.md) | v1 in / out scope |
| [docs/SCHEMA.md](docs/SCHEMA.md) | skill / workflow schema cheatsheet + compile graph |
| [docs/SHOWCASE.md](docs/SHOWCASE.md) | Examples and demo scenarios |
| [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) | Contributing guide (10-minute path) |
| [docs/ROADMAP.md](docs/ROADMAP.md) | v0.x / v1.0 / v1.x roadmap |
| [docs/REPO-SETTINGS.md](docs/REPO-SETTINGS.md) | Recommended GitHub repo settings |
| [docs/RFC-TEMPLATE.md](docs/RFC-TEMPLATE.md) | Template for significant change proposals |

## Contributing

Any form of contribution is welcome:

- Open an Issue (bug / feature / submit a new skill).
- Send a PR (see the 10-minute path in [CONTRIBUTING.md](docs/CONTRIBUTING.md)).
- Add a real scenario to the [Showcase](docs/SHOWCASE.md).

## License

MIT — see `LICENSE` (added before v1).

---

**If this project helps you, a Star ⭐ is the most direct way to help others find it.**