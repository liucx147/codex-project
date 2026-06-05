#!/usr/bin/env node
// scripts/verify-load.mjs
// Local "fake Codex loader" used to validate a skill-forge plugin.
// Step 2: validates plugin.json and walks manifest.skills.
// Step 3: also walks examples/*/build/ and cross-checks node references
//         between the orchestrator SKILL.md and the per-node SKILL.md.

import { readFile, readdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);
const ROOT       = resolve(__dirname, "..");

const errors = [];
const skills = [];

function fail(msg) { errors.push(msg); }
function ok(msg)   { process.stdout.write("  ok  " + msg + "\n"); }

function parseFrontmatter(text) {
  if (!text.startsWith("---")) return null;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return null;
  const block = text.slice(3, end).trim();
  const out = {};
  for (const rawLine of block.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const [, k, vRaw] = m;
    const v = vRaw.trim();
    if (v.startsWith("[") && v.endsWith("]")) {
      out[k] = v.slice(1, -1).split(",").map(s => s.trim()).filter(Boolean);
    } else if (v === "true" || v === "false") {
      out[k] = (v === "true");
    } else {
      out[k] = v.replace(/^"(.*)"$/, "$1");
    }
  }
  return out;
}

async function pathExists(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function walk(dir, filename) {
  const out = [];
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p, filename));
    else if (e.isFile() && e.name === filename) out.push(p);
  }
  return out;
}

async function validatePlugin() {
  // banner is read separately at top of main()
  const pluginPath = join(ROOT, ".codex-plugin", "plugin.json");
  if (!await pathExists(pluginPath)) { fail("missing .codex-plugin/plugin.json"); return null; }
  let manifest;
  try { manifest = JSON.parse(await readFile(pluginPath, "utf8")); }
  catch (e) { fail("plugin.json is not valid JSON: " + e.message); return null; }

  for (const key of ["name", "version", "description", "skills"]) {
    const v = manifest[key];
    if (v === undefined || v === null || v === "") fail(`plugin.json field "${key}" is empty`);
  }
  if (!Array.isArray(manifest.skills) || manifest.skills.length === 0) {
    fail("plugin.json \"skills\" must be a non-empty array");
  }
  ok(`plugin.json (name=${manifest.name}, version=${manifest.version}, skills=${manifest.skills.length})`);
  return manifest;
}

async function validateSkillFile(file) {
  const raw = await readFile(file, "utf8");
  const text = raw.charCodeAt(0) === 0xFEFF ? raw.slice(1) : raw;
  const fm = parseFrontmatter(text);
  if (!fm) { fail(`${relative(ROOT, file)} has no YAML frontmatter`); return; }
  for (const k of ["name", "description"]) {
    if (!fm[k] || (typeof fm[k] === "string" && fm[k].trim() === "")) {
      fail(`${relative(ROOT, file)} frontmatter missing "${k}"`);
      return;
    }
  }
  const rel = relative(ROOT, file);
  skills.push({ name: fm.name, description: fm.description, file: rel, allowedTools: fm["allowed-tools"] ?? [] });
  ok(rel + " (name=" + fm.name + ")");
}

async function validateExamplesBuild() {
  const examplesRoot = join(ROOT, "examples");
  if (!await pathExists(examplesRoot)) return;
  const examples = (await readdir(examplesRoot, { withFileTypes: true }))
    .filter(e => e.isDirectory())
    .map(e => join(examplesRoot, e.name));

  for (const ex of examples) {
    const buildDir = join(ex, "build");
    if (!await pathExists(buildDir)) continue;
    process.stdout.write("\n[examples] " + relative(ROOT, ex) + "\n");

    // Walk orchestrator first so we know the workflow.json shape.
    const orchDir = join(buildDir, "orchestrator");
    if (await pathExists(orchDir)) {
      await validateSkillFile(join(orchDir, "SKILL.md"));
      if (!await pathExists(join(orchDir, "run.mjs"))) {
        fail("orchestrator missing run.mjs: " + relative(ROOT, orchDir));
      }
      const wfPath = join(orchDir, "workflow.json");
      if (await pathExists(wfPath)) {
        const wf = JSON.parse(await readFile(wfPath, "utf8"));
        const nodeIds = new Set((wf.nodes ?? []).map(n => n.id));
        // Verify every node has a SKILL.md in build/skills/<id>/
        for (const id of nodeIds) {
          const nodeSkill = join(buildDir, "skills", id, "SKILL.md");
          if (!await pathExists(nodeSkill)) {
            fail("node " + id + " has no SKILL.md under " + relative(ROOT, buildDir));
          }
        }
        // Verify every edge references real nodes
        for (const e of wf.edges ?? []) {
          if (!nodeIds.has(e.from) || !nodeIds.has(e.to)) {
            fail("edge " + JSON.stringify(e) + " references unknown node");
          }
        }
        ok("cross-check: " + nodeIds.size + " nodes, " + (wf.edges ?? []).length + " edges");
      } else {
        fail("orchestrator workflow.json missing: " + relative(ROOT, wfPath));
      }
    }

    // Walk all per-node SKILL.md files for frontmatter validation.
    const nodeSkills = await walk(join(buildDir, "skills"), "SKILL.md");
    for (const f of nodeSkills) await validateSkillFile(f);
  }
}

async function main() {
  try {
    const _raw = await readFile(join(ROOT, ".codex-plugin", "plugin.json"), "utf8");
    const _m = JSON.parse(_raw);
    process.stdout.write("verify-load: " + (_m.name ?? "skill-forge") + " v" + (_m.version ?? "0.0.0") + "\n");
  } catch {
    process.stdout.write("verify-load: skill-forge\n");
  }
  // banner is printed after manifest is loaded below.
  const manifest = await validatePlugin();
  // (banner printed at top of validatePlugin)

// (banner printed right after manifest load)
  if (!manifest) {
    process.stderr.write("\nFAIL: plugin manifest validation failed\n");
    process.exit(1);
  }
  for (const dir of manifest.skills) {
    const abs = resolve(ROOT, dir);
    if (!await pathExists(abs)) { fail("skills path does not exist: " + dir); continue; }
    const files = await walk(abs, "SKILL.md");
    if (files.length === 0) { fail("no SKILL.md found under " + dir); continue; }
    for (const f of files) await validateSkillFile(f);
  }

  // Step 3 cross-check
  await validateExamplesBuild();

  process.stdout.write("\nDiscovered " + skills.length + " skill(s):\n");
  for (const s of skills) {
    process.stdout.write("  - " + s.name + "  (" + s.file + ")  tools=[" + (s.allowedTools || []).join(", ") + "]\n");
  }

  if (errors.length) {
    process.stderr.write("\nFAIL: " + errors.length + " issue(s)\n");
    for (const e of errors) process.stderr.write("  - " + e + "\n");
    process.exit(1);
  }
  process.stdout.write("\nAll checks passed.\n");
}

main().catch(err => { process.stderr.write("unexpected error: " + (err.stack || err) + "\n"); process.exit(2); });