import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import { checkRepo } from "../src/checker.js";

test("good example repo passes", () => {
  const repoPath = path.resolve("examples/good-repo");
  const result = checkRepo(repoPath);

  assert.equal(result.ok, true);
  assert.deepEqual(result.missingFiles, []);
});

test("bad example repo fails with missing required files", () => {
  const repoPath = path.resolve("examples/bad-repo");
  const result = checkRepo(repoPath);

  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /Missing required file: AGENTS\.md/);
});

test("protected changed files produce warnings", () => {
  const repoPath = path.resolve("examples/good-repo");
  const result = checkRepo(repoPath, {
    changedFiles: ["source-data/leads.csv", "src/app.js"]
  });

  assert.equal(result.ok, true);
  assert.deepEqual(result.touchedProtectedFiles, ["source-data/leads.csv"]);
  assert.match(result.warnings.join("\n"), /Protected paths touched/);
});

test("invalid config fails clearly", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "operatorkit-test-"));
  fs.mkdirSync(path.join(temp, ".operatorkit"));
  fs.writeFileSync(path.join(temp, ".operatorkit", "config.json"), "{ nope");

  const result = checkRepo(temp);

  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /Invalid \.operatorkit\/config\.json/);
});
