# AGENTS.md

## Purpose

This file gives AI coding agents durable operating guidance for this repository.

## How To Start

1. Read `README.md`.
2. Read `INDEX.md` for the project map.
3. Read `STATUS.md` for current state.
4. Define what "done" means for the task before opening large folders.
5. Load deeper files only when needed.

## Safety Rules

- Do not delete, move, rename, merge, or archive source files without maintainer approval.
- Do not modify protected folders without explicit approval.
- Do not publish packages, push releases, send messages, or call live external services unless the task explicitly asks for it.
- Preserve user or maintainer changes you did not make.
- Keep edits scoped to the requested behavior.

## Protected Folders

See `PROTECTED_FOLDERS.md` and `.operatorkit/config.json`.

## Validation

Before handoff, run the smallest relevant validation:

```bash
npm test
```

Replace this command with the actual project checks.

## Done Definition

A task is done when the requested behavior works, relevant validation passes, docs are updated when needed, and any remaining risk is clearly reported.
