#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkRepo, formatCheckResult } from "./checker.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const templatesRoot = path.join(repoRoot, "templates");

const [, , command, targetArg, ...args] = process.argv;

async function main() {
  if (!command || command === "help" || command === "--help" || command === "-h") {
    printHelp();
    return;
  }

  const targetPath = path.resolve(targetArg && !targetArg.startsWith("--") ? targetArg : ".");

  if (command === "init") {
    const force = args.includes("--force") || process.argv.includes("--force");
    initRepo(targetPath, { force });
    return;
  }

  if (command === "adapt") {
    const adapter = targetArg;
    const adapterTarget = path.resolve(args.find((arg) => !arg.startsWith("--")) ?? ".");
    const force = args.includes("--force") || process.argv.includes("--force");
    adaptRepo(adapter, adapterTarget, { force });
    return;
  }

  if (command === "check") {
    const changedFiles = readChangedFilesArg(args);
    const result = checkRepo(targetPath, { changedFiles });
    console.log(formatCheckResult(result));
    process.exitCode = result.ok ? 0 : 1;
    return;
  }

  if (command === "doctor") {
    doctor(targetPath);
    return;
  }

  console.error(`Unknown command: ${command}`);
  printHelp();
  process.exitCode = 1;
}

function printHelp() {
  console.log(`OperatorKit

Usage:
  operatorkit init [path] [--force]
  operatorkit adapt <claude|copilot> [path] [--force]
  operatorkit check [path] [--changed-files file1,file2]
  operatorkit doctor [path]

Commands:
  init    Copy OperatorKit templates into a repo.
  adapt   Add tool-specific instruction adapters that point back to AGENTS.md.
  check   Validate repo-readiness files and protected-folder policy.
  doctor  Print local environment and repo-readiness summary.
`);
}

function initRepo(targetPath, { force = false } = {}) {
  ensureDir(targetPath);
  const copied = [];
  const skipped = [];

  copyTemplateTree(templatesRoot, targetPath, { force, copied, skipped });

  console.log(`OperatorKit initialized: ${targetPath}`);
  if (copied.length > 0) {
    console.log("");
    console.log("Copied:");
    for (const file of copied) console.log(`- ${file}`);
  }
  if (skipped.length > 0) {
    console.log("");
    console.log("Skipped existing files:");
    for (const file of skipped) console.log(`- ${file}`);
    console.log("");
    console.log("Run with --force to overwrite existing files.");
  }
}

function adaptRepo(adapter, targetPath, { force = false } = {}) {
  if (!adapter || !["claude", "copilot"].includes(adapter)) {
    console.error("Adapter must be one of: claude, copilot");
    process.exitCode = 1;
    return;
  }

  const adapterFile = adapter === "claude" ? "CLAUDE.md" : ".github/copilot-instructions.md";
  const content = adapter === "claude" ? claudeAdapterContent() : copilotAdapterContent();
  const targetFile = path.join(targetPath, adapterFile);

  ensureDir(path.dirname(targetFile));
  if (fs.existsSync(targetFile) && !force) {
    console.log(`Skipped existing adapter: ${adapterFile}`);
    console.log("Run with --force to overwrite it.");
    return;
  }

  fs.writeFileSync(targetFile, content);
  console.log(`Created ${adapter} adapter: ${adapterFile}`);
}

function claudeAdapterContent() {
  return `# CLAUDE.md

@AGENTS.md

## Claude Code

- Treat AGENTS.md as the shared source of project instructions.
- Keep this file small; put cross-agent rules in AGENTS.md instead of duplicating them here.
- Use Claude-specific notes here only when they cannot be expressed in the shared AGENTS.md file.
`;
}

function copilotAdapterContent() {
  return `# GitHub Copilot Instructions

Use AGENTS.md as the shared source of project instructions for this repository.

Before making changes:

- Read AGENTS.md.
- Respect PROTECTED_FOLDERS.md and .operatorkit/config.json.
- Prefer the validation commands listed in AGENTS.md.
- Keep pull requests small and easy for a maintainer to review.
`;
}

function doctor(targetPath) {
  const result = checkRepo(targetPath);
  const packageJsonPath = path.join(repoRoot, "package.json");
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

  console.log("OperatorKit doctor");
  console.log("");
  console.log(`Version: ${packageJson.version}`);
  console.log(`Node: ${process.version}`);
  console.log(`Target: ${result.root}`);
  console.log(`Config: ${result.configPath}`);
  console.log("");
  console.log(formatCheckResult(result));
}

function copyTemplateTree(sourceRoot, targetRoot, state, relative = "") {
  for (const entry of fs.readdirSync(path.join(sourceRoot, relative), { withFileTypes: true })) {
    const sourceRelative = path.join(relative, entry.name);
    const sourcePath = path.join(sourceRoot, sourceRelative);
    const targetPath = path.join(targetRoot, sourceRelative);

    if (entry.isDirectory()) {
      ensureDir(targetPath);
      copyTemplateTree(sourceRoot, targetRoot, state, sourceRelative);
      continue;
    }

    ensureDir(path.dirname(targetPath));
    const displayPath = sourceRelative.replaceAll("\\", "/");
    if (fs.existsSync(targetPath) && !state.force) {
      state.skipped.push(displayPath);
      continue;
    }

    fs.copyFileSync(sourcePath, targetPath);
    state.copied.push(displayPath);
  }
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readChangedFilesArg(args) {
  const inline = args.find((arg) => arg.startsWith("--changed-files="));
  if (inline) return splitChangedFiles(inline.replace("--changed-files=", ""));

  const index = args.indexOf("--changed-files");
  if (index >= 0 && args[index + 1]) return splitChangedFiles(args[index + 1]);

  return [];
}

function splitChangedFiles(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
