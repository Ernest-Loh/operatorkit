# Protected Folders

Protected folders are paths that AI agents can read for context, but should not casually edit.

## OperatorKit Protected Paths

- `templates/`: files copied into user repositories.
- `examples/`: fixtures used to verify checker behavior.
- `docs/`: application and project-positioning drafts.

## Rule

Agents should not move, delete, rename, rewrite, bulk edit, or reorganize protected folders without explicit maintainer approval.

## Why

Protected folders often contain source-of-truth records, sensitive information, client materials, legal documents, or archival evidence. A helpful agent can still create damage if it treats those folders like normal code.

## Configuration

Update `.operatorkit/config.json`:

```json
{
  "protectedFolders": [
    "templates/",
    "examples/",
    "docs/"
  ]
}
```
