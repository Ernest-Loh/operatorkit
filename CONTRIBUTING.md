# Contributing

OperatorKit is early. Useful contributions should make repositories clearer, safer, or easier to maintain with AI agents.

## Local Setup

```bash
npm install
npm test
npm run check
```

## Contribution Rules

- Keep the CLI dependency-light.
- Add tests for checker behavior.
- Keep templates understandable to non-specialists.
- Do not assume one AI tool. OperatorKit should work for Codex-style workflows while staying useful for other coding agents.

## Pull Request Checklist

- [ ] Tests pass.
- [ ] README or templates are updated if behavior changes.
- [ ] Protected-folder behavior is preserved.
- [ ] The change is small enough to review.
