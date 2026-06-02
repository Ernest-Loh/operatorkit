# OperatorKit

OperatorKit makes a repository easier and safer to run with AI coding agents.

It gives maintainers a small operating layer for their repo: clear instructions, protected folders, status files, review gates, and automated checks. The goal is simple: when you invite Codex, Claude Code, Cursor, or another coding agent into a project, the agent should know where to look, what "done" means, and which parts of the repo need human approval before editing.

## Why This Exists

AI coding agents are powerful, but most repositories are not written for them. A normal repo may have a README and some tests, but it often does not explain:

- which folders are source-of-truth data,
- which files must not be changed casually,
- where current project status lives,
- what counts as a safe local validation,
- when an agent should stop and ask a maintainer.

OperatorKit turns those expectations into reusable files and checks.

## What You Get

- `AGENTS.md` template for durable agent instructions.
- Protected folder policy template for sensitive or source-of-truth areas.
- `STATUS.md`, `INDEX.md`, `DECISIONS.md`, `ROADMAP.md`, `CHANGELOG.md`, and `CONTRIBUTING.md` templates.
- `operatorkit init` to add the starter files to a repo.
- `operatorkit adapt claude` and `operatorkit adapt copilot` to bridge tool-specific instruction files back to `AGENTS.md`.
- `operatorkit check` to validate whether a repo is agent-ready.
- `operatorkit doctor` to explain the local setup.
- GitHub Action workflow for repo-readiness checks and protected-folder warnings.
- Good and bad example repos for testing the rules.

## Install Locally

From this repo:

```bash
npm install
npm test
node src/cli.js check .
```

To try the CLI in another local folder without publishing:

```bash
node /path/to/operatorkit/src/cli.js init /path/to/your/repo
node /path/to/operatorkit/src/cli.js check /path/to/your/repo
```

## CLI

### `operatorkit init [path]`

Adds the core OperatorKit files to a repository. Existing files are not overwritten unless `--force` is passed.

```bash
operatorkit init .
operatorkit init ../my-repo --force
```

### `operatorkit adapt <claude|copilot> [path]`

Creates a small tool-specific adapter file that points back to the shared `AGENTS.md` instructions.

```bash
operatorkit adapt claude .
operatorkit adapt copilot .
```

This avoids duplicating the same instructions across agent tools. `CLAUDE.md` imports `AGENTS.md`, while GitHub Copilot gets `.github/copilot-instructions.md` with a short pointer to the same shared policy.

### `operatorkit check [path]`

Checks whether a repository has the core files and policy configuration expected by OperatorKit.

```bash
operatorkit check .
```

### `operatorkit doctor [path]`

Shows local environment and repo-readiness information.

```bash
operatorkit doctor .
```

## Protected Folders

A protected folder is any part of a repo that an AI agent should not edit casually. Examples:

- `finance/`
- `legal/`
- `client-assets/`
- `source-data/`
- `credentials/`
- `archive/`

The point is not to block useful work. The point is to make the approval boundary explicit:

> Read for context when needed. Do not move, delete, rename, rewrite, or bulk edit without maintainer approval.

OperatorKit stores that policy in `.operatorkit/config.json` and documents it in `PROTECTED_FOLDERS.md`.

## GitHub Action

Copy `templates/.github/workflows/operator-readiness.yml` into your repo as:

```text
.github/workflows/operator-readiness.yml
```

The workflow runs `operatorkit check` and warns when pull requests touch protected paths.

## How OperatorKit Is Different

OperatorKit is not trying to replace `AGENTS.md` or Claude-specific template projects. It builds on them.

- `AGENTS.md` is the shared instruction standard.
- Claude Code reads `CLAUDE.md`, so OperatorKit can generate a tiny `CLAUDE.md` adapter that imports `AGENTS.md`.
- GitHub Copilot can use repository custom instructions, so OperatorKit can generate a small Copilot adapter too.
- OperatorKit's main opinion is operational: protected folders, status files, decisions, repo-readiness checks, and maintainer review gates.

## Who This Is For

OperatorKit is for:

- open-source maintainers using AI agents for triage, review, docs, and releases,
- solo founders who keep their business logic inside a repo,
- creative and operations teams with source assets and generated outputs,
- anyone who wants AI assistance without losing the project map.

## Roadmap

The MVP is deliberately small. Next useful additions:

- richer PR comments for protected-folder changes,
- repo health score output as JSON,
- dashboard view for stale docs and open decisions,
- Cursor adapter support,
- examples for small business, OSS library, creative production, and data-research repos,
- stack-aware checks for package managers, test commands, and stale file references.

## Status

Public MVP. The current release is intentionally small: templates, protected-folder policy, CLI checks, cross-agent adapters, fixtures, and tests.
