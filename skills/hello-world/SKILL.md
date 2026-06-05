---
name: hello-world
description: Print a greeting line. Used as the smoke-test skill that proves the skill-forge plugin loads and runs.
allowed-tools: [node]
---

# hello-world

The simplest possible Codex skill. It exists to prove the plugin skeleton works end-to-end:

1. Codex loads `.codex-plugin/plugin.json`.
2. Codex discovers `skills/hello-world/SKILL.md`.
3. Codex parses the frontmatter and resolves the `run.mjs` entry point.
4. `node skills/hello-world/run.mjs` prints `hello, skill` and exits 0.

## Inputs

None.

## Outputs

A single line on stdout: `hello, skill`.

## How to run

```sh
node skills/hello-world/run.mjs
```

## Notes

This skill is the M5 acceptance fixture for the v1 release. It must not gain features until Step 3 lands.
