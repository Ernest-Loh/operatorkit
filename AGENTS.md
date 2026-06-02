# OperatorKit AGENTS.md

## Purpose

OperatorKit is an open-source starter system for making repositories easier and safer to maintain with AI coding agents.

## Agent Rules

- Keep changes small, clear, and testable.
- Do not publish packages, push to GitHub, or submit external applications unless the maintainer explicitly approves.
- Do not add heavy dependencies for simple filesystem checks.
- Prefer plain Node.js standard-library code for the CLI.
- Update tests when behavior changes.
- Treat `examples/` as fixtures; if the checker behavior changes, keep the good and bad examples aligned.

## Validation

Run before handoff:

```bash
npm test
npm run check
npm run doctor
```

## Protected Areas

- `.operatorkit/config.json`: policy contract for the repo.
- `templates/`: public starter files users will copy into their own repos.
- `docs/openai-codex-for-oss-application-draft.md`: application draft only; do not submit it.

## Done Definition

A change is done when the CLI still runs, tests pass, examples remain useful, and docs match the current behavior.
