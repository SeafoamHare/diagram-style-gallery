#!/usr/bin/env node
import { UsageError } from "./language.js";
import { run } from "./run.js";

try {
  if (!run(process.argv.slice(2))) process.exitCode = 1;
} catch (err) {
  if (!(err instanceof UsageError)) throw err;
  console.error(err.message);
  process.exitCode = 2;
}
