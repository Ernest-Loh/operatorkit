import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const cliPath = path.resolve("src/cli.js");

test("adapt claude creates a CLAUDE.md adapter that imports AGENTS.md", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "operatorkit-cli-"));

  execFileSync("node", [cliPath, "adapt", "claude", temp], { encoding: "utf8" });
  const content = fs.readFileSync(path.join(temp, "CLAUDE.md"), "utf8");

  assert.match(content, /@AGENTS\.md/);
  assert.match(content, /Claude Code/);
});

test("adapt copilot creates repository custom instructions", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "operatorkit-cli-"));

  execFileSync("node", [cliPath, "adapt", "copilot", temp], { encoding: "utf8" });
  const content = fs.readFileSync(path.join(temp, ".github", "copilot-instructions.md"), "utf8");

  assert.match(content, /GitHub Copilot Instructions/);
  assert.match(content, /AGENTS\.md/);
});
