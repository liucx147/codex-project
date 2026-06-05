// tests/workflow.test.mjs
// End-to-end test for every example under examples/:
//   M1  workflow.json validates against workflow.schema.json
//   M2  compile.mjs produces node_count SKILL.md + 1 orchestrator
//   M5  build/ output passes scripts/verify-load.mjs
//   M3  orchestrator runs end-to-end with mocked external calls

import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFile, readdir, stat } from "node:fs/promises";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import Ajv from "ajv/dist/2020.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT      = resolve(__dirname, "..");
const EXAMPLES  = join(ROOT, "examples");

const ajv = new Ajv({ allErrors: true });
const workflowSchema = JSON.parse(await readFile(join(ROOT, "docs", "schemas", "workflow.schema.json"), "utf8"));
const validateWorkflow = ajv.compile(workflowSchema);

function run(cmd, args, opts = {}) {
  return new Promise((resolveRun, rejectRun) => {
    const p = spawn(cmd, args, { stdio: "inherit", ...opts });
    p.on("exit", code => code === 0 ? resolveRun() : rejectRun(new Error(`${cmd} ${args.join(" ")} exited ${code}`)));
  });
}

async function listExamples() {
  const entries = await readdir(EXAMPLES, { withFileTypes: true });
  return entries.filter(e => e.isDirectory()).map(e => join(EXAMPLES, e.name));
}

test("M1: every workflow.json validates and has >=4 nodes of 3 distinct types", async () => {
  const examples = await listExamples();
  assert.ok(examples.length >= 1, "expected at least one example");
  for (const dir of examples) {
    const wfPath = join(dir, "workflow.json");
    assert.ok(await stat(wfPath).then(() => true).catch(() => false), `${wfPath} must exist`);
    const wf = JSON.parse(await readFile(wfPath, "utf8"));
    const ok = validateWorkflow(wf);
    assert.equal(ok, true, `${wfPath} must validate: ${JSON.stringify(validateWorkflow.errors, null, 2)}`);
    assert.ok(wf.nodes.length >= 4, `${wfPath}: expected >=4 nodes, got ${wf.nodes.length}`);
    const types = new Set(wf.nodes.map(n => n.type));
    for (const t of ["skill-call", "llm-prompt", "http-fetch"]) {
      assert.ok(types.has(t), `${wfPath}: must include a node of type ${t}`);
    }
  }
});

test("M2: every example compiles to node_count SKILL.md + 1 orchestrator", async () => {
  const examples = await listExamples();
  for (const dir of examples) {
    await run("node", [join(dir, "compile.mjs")]);
    const wf = JSON.parse(await readFile(join(dir, "workflow.json"), "utf8"));
    const skillsDir = join(dir, "build", "skills");
    const entries = await readdir(skillsDir);
    const orchPath = join(dir, "build", "orchestrator", "SKILL.md");
    const orchStat = await stat(orchPath);
    assert.ok(orchStat.isFile(), `${dir}: orchestrator SKILL.md must exist`);
    assert.equal(entries.length, wf.nodes.length, `${dir}: expected ${wf.nodes.length} node SKILL.md, got ${entries.length}`);
    for (const node of wf.nodes) {
      const f = join(skillsDir, node.id, "SKILL.md");
      await stat(f);
    }
  }
});

test("M5: every example build passes scripts/verify-load.mjs", async () => {
  await run("node", [join(ROOT, "scripts", "verify-load.mjs")]);
});

test("M3: every example orchestrator runs end-to-end with mocked http + llm bodies", async () => {
  const examples = await listExamples();
  const env = { ...process.env, MOCK_HTTP_BODY: "mock-fetched-page-body", MOCK_LLM_BODY: "mock-llm-summary" };
  for (const dir of examples) {
    await run("node", [join(dir, "build", "orchestrator", "run.mjs")], { env });
  }
});
import { rm } from "node:fs/promises";

test("Step 5: feedback-digest writes docs/digests/YYYY-Www.md with linked issues", async () => {
  // Clean any prior digest so the test is idempotent.
  const digestDir = join(ROOT, "docs", "digests");
  try { await rm(digestDir, { recursive: true, force: true }); } catch {}

  const env = { ...process.env, MOCK_FEEDBACK: "1" };
  await run("node", [join(ROOT, "skills", "feedback-digest", "run.mjs")], { env });

  // The aggregator should have recreated the directory and dropped a dated file in it.
  const files = (await import("node:fs/promises")).readdir ? null : null;
  const fs = await import("node:fs/promises");
  const entries = (await fs.readdir(digestDir)).filter(n => n.endsWith(".md"));
  assert.ok(entries.length >= 1, `expected at least one digest file in ${digestDir}, got: ${JSON.stringify(entries)}`);

  const content = await fs.readFile(join(digestDir, entries[0]), "utf8");
  // The digest must contain a linked Issue / PR reference for at least one fixture item.
  assert.ok(/\[(Issue|PR) #\d+\]\(https:\/\/github\.com\//.test(content),
    "digest must contain at least one linked Issue/PR reference");
  // It must also carry the AI-drafted disclaimer.
  assert.ok(/AI-drafted/.test(content), "digest must mark itself as AI-drafted");
  // The two fixture PRs are #15 and #16; at least one should appear.
  assert.ok(/#15|#16/.test(content), "digest should mention at least one fixture PR");
});