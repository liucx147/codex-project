#!/usr/bin/env node
// step-2 prototype -- minimal Codex skill body. Do not add features.
import process from 'node:process';

const greeting = process.env.HELLO_TARGET ?? 'skill';
process.stdout.write(`hello, ${greeting}\n`);
