import fs from "node:fs";
import path from "node:path";

export const DEFAULT_REQUIRED_FILES = [
  "README.md",
  "AGENTS.md",
  "INDEX.md",
  "STATUS.md",
  "DECISIONS.md",
  "ROADMAP.md",
  "CONTRIBUTING.md",
  "CHANGELOG.md",
  "PROTECTED_FOLDERS.md"
];

export const DEFAULT_PROTECTED_FOLDERS = [
  "finance/",
  "legal/",
  "client-assets/",
  "source-data/",
  "credentials/",
  "archive/"
];

export function normalizeRepoPath(repoPath = ".") {
  return path.resolve(repoPath);
}

export function readConfig(repoPath) {
  const configPath = path.join(repoPath, ".operatorkit", "config.json");
  if (!fs.existsSync(configPath)) {
    return {
      path: configPath,
      exists: false,
      config: {
        requiredFiles: DEFAULT_REQUIRED_FILES,
        protectedFolders: DEFAULT_PROTECTED_FOLDERS
      },
      error: null
    };
  }

  try {
    const parsed = JSON.parse(fs.readFileSync(configPath, "utf8"));
    return {
      path: configPath,
      exists: true,
      config: {
        requiredFiles: Array.isArray(parsed.requiredFiles) ? parsed.requiredFiles : DEFAULT_REQUIRED_FILES,
        protectedFolders: Array.isArray(parsed.protectedFolders)
          ? parsed.protectedFolders
          : DEFAULT_PROTECTED_FOLDERS
      },
      error: null
    };
  } catch (error) {
    return {
      path: configPath,
      exists: true,
      config: {
        requiredFiles: DEFAULT_REQUIRED_FILES,
        protectedFolders: DEFAULT_PROTECTED_FOLDERS
      },
      error: error.message
    };
  }
}

export function checkRepo(repoPath = ".", options = {}) {
  const root = normalizeRepoPath(repoPath);
  const configResult = readConfig(root);
  const requiredFiles = configResult.config.requiredFiles;
  const protectedFolders = configResult.config.protectedFolders;
  const changedFiles = options.changedFiles ?? [];

  const missingFiles = requiredFiles.filter((file) => !fs.existsSync(path.join(root, file)));
  const existingProtectedFolders = protectedFolders.filter((folder) => fs.existsSync(path.join(root, folder)));
  const touchedProtectedFiles = changedFiles.filter((file) =>
    protectedFolders.some((folder) => normalizeRelative(file).startsWith(normalizeRelative(folder)))
  );

  const warnings = [];
  if (!configResult.exists) {
    warnings.push("Missing .operatorkit/config.json; using default OperatorKit policy.");
  }
  if (existingProtectedFolders.length === 0) {
    warnings.push("No configured protected folders exist yet. That may be fine, but confirm the policy is intentional.");
  }
  if (touchedProtectedFiles.length > 0) {
    warnings.push(`Protected paths touched: ${touchedProtectedFiles.join(", ")}`);
  }

  const errors = [];
  if (configResult.error) {
    errors.push(`Invalid .operatorkit/config.json: ${configResult.error}`);
  }
  for (const file of missingFiles) {
    errors.push(`Missing required file: ${file}`);
  }

  return {
    root,
    ok: errors.length === 0,
    errors,
    warnings,
    requiredFiles,
    missingFiles,
    protectedFolders,
    existingProtectedFolders,
    touchedProtectedFiles,
    configPath: configResult.path
  };
}

export function formatCheckResult(result) {
  const lines = [];
  lines.push(`OperatorKit check: ${result.root}`);
  lines.push(result.ok ? "Status: PASS" : "Status: FAIL");

  if (result.errors.length > 0) {
    lines.push("");
    lines.push("Errors:");
    for (const error of result.errors) lines.push(`- ${error}`);
  }

  if (result.warnings.length > 0) {
    lines.push("");
    lines.push("Warnings:");
    for (const warning of result.warnings) lines.push(`- ${warning}`);
  }

  lines.push("");
  lines.push(`Required files: ${result.requiredFiles.length}`);
  lines.push(`Protected folders configured: ${result.protectedFolders.length}`);
  lines.push(`Protected folders present: ${result.existingProtectedFolders.length}`);

  return lines.join("\n");
}

function normalizeRelative(file) {
  return file.replaceAll("\\", "/").replace(/^\.\/+/, "");
}
