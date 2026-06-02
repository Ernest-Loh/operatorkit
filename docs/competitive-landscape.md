# Competitive Landscape

This note keeps OperatorKit honest before public release.

## Nearby Projects

### AGENTS.md

`AGENTS.md` is the shared convention for repository-level AI-agent instructions. OperatorKit should not pretend to invent that standard. It should help maintainers operationalize it with templates, checks, protected folders, and adapters.

### CLAUDE.md Template Tools

Claude-specific tools such as `dotclaudemd` focus on scaffolding, linting, and health-checking `CLAUDE.md`. OperatorKit should not compete as a Claude-only template registry. Its Claude support should stay as an adapter: create `CLAUDE.md` that imports `AGENTS.md`, then leave Claude-specific depth to dedicated Claude tools.

### GitHub Copilot Repository Instructions

GitHub Copilot supports repository custom instructions. OperatorKit should generate a small adapter file that points back to the shared repo policy instead of duplicating the whole instruction set.

## OperatorKit Differentiator

OperatorKit is a repo operations layer for agent-assisted maintenance:

- shared instruction templates,
- protected-folder policy,
- repo-readiness checks,
- GitHub Action warnings,
- cross-agent adapters,
- maintainer-facing status, decision, roadmap, and contribution files.

The project should be marketed as "make your repo agent-ready" rather than "generate an AGENTS.md file."
