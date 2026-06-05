#!/usr/bin/env node
// examples/hello-pipeline/compile.mjs -- thin wrapper around the shared compiler.
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";

const here     = dirname(fileURLToPath(import.meta.url));
const compiler = join(here, "..", "..", "scripts", "compile-workflow.mjs");
const p = spawn(process.execPath, [compiler, here], { stdio: "inherit" });
p.on("exit", code => process.exit(code ?? 0));