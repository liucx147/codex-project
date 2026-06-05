#!/usr/bin/env node
// step-5 prototype -- thin entry point that delegates to the aggregator script.
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";

const here       = dirname(fileURLToPath(import.meta.url));
const aggregator = join(here, "..", "..", "scripts", "aggregate-feedback.mjs");
const p = spawn(process.execPath, [aggregator], { stdio: "inherit" });
p.on("exit", code => process.exit(code ?? 0));