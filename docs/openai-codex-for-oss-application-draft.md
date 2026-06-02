# OpenAI Codex for OSS Application Draft

Status: Draft only. Do not submit until Ernest gives explicit application approval.

## Project

OperatorKit

## Repository URL

https://github.com/Ernest-Loh/operatorkit

## Maintainer Role

Primary maintainer and project creator.

## Short Description

OperatorKit helps open-source maintainers make repositories safer and easier to maintain with AI coding agents. It provides templates, protected-folder policies, repo-readiness checks, GitHub Actions, and maintainer workflows for Codex-assisted review, triage, documentation, and release preparation.

## Why This Project Matters

AI coding agents are becoming a normal part of software maintenance, but most repositories do not clearly tell agents how to operate safely. Maintainers often rely on scattered README notes, implicit norms, or one-off prompts. That creates avoidable risk when an agent touches source data, generated artifacts, client files, credentials, archives, or other sensitive areas.

OperatorKit gives maintainers a reusable operating layer:

- durable `AGENTS.md` instructions,
- cross-agent adapters for Claude Code and GitHub Copilot,
- project map and status files,
- protected-folder policy,
- local CLI validation,
- GitHub Action checks,
- example fixtures showing passing and failing repo states.

The project is useful for open-source maintainers, solo founders, research repos, creative production teams, and anyone using Codex-style agents for ongoing repository work.

## How Codex Would Help Maintain This Project

Codex would be used for:

- improving template quality across different repo profiles,
- maintaining CLI behavior and tests,
- reviewing pull requests for policy drift,
- generating fixtures for common repo types,
- drafting release notes and changelog entries,
- triaging issues into docs, checker behavior, or roadmap items,
- keeping GitHub Action examples current.

## How API Credits Would Be Used

API credits would support maintainer automation and examples:

- repo-readiness summaries for fixture repositories,
- AI-assisted issue triage for user-submitted repo patterns,
- PR review summaries focused on protected-folder changes,
- documentation improvement suggestions,
- generated examples for OSS library, founder workspace, creative production, and data-research repo profiles.

Credits would not be used for spam, outreach, scraping private repositories, or submitting automated changes without maintainer review.

## Current MVP Evidence

- CLI commands: `operatorkit init`, `operatorkit adapt claude`, `operatorkit adapt copilot`, `operatorkit check`, `operatorkit doctor`.
- Templates: `AGENTS.md`, `INDEX.md`, `STATUS.md`, `DECISIONS.md`, `ROADMAP.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `PROTECTED_FOLDERS.md`.
- GitHub Action workflow for readiness checks.
- Good and bad example repos.
- Tests using Node's built-in test runner.

## Roadmap Evidence

Near-term roadmap:

- JSON output for CI and integrations.
- PR comment reporter for protected-folder changes.
- Local dashboard for stale docs and open decisions.
- More templates for common repo types.
- Stack-aware freshness checks for package managers, test commands, and stale file references.

## Application Notes

Suggested application framing:

> OperatorKit is open-source maintainer infrastructure for the AI-agent era. It helps maintainers make repository rules, protected paths, project status, and validation commands explicit so Codex can assist with review, triage, documentation, and release work without guessing the project's boundaries.

## Pre-Submission Checklist

- [x] Create public GitHub repo.
- [x] Push local MVP.
- [x] Confirm README renders cleanly enough for public GitHub review.
- [ ] Confirm workflow template is acceptable before enabling root GitHub Action.
- [ ] Add screenshots or terminal GIF.
- [x] Create first issues and roadmap labels.
- [ ] Tag `v0.1.0`.
- [ ] Fill OpenAI form with public repo URL and OpenAI org ID.
