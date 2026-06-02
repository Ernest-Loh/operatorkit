# OperatorKit Decisions

## 2026-06-02: Build as a small Node CLI first

Decision: Use a dependency-light Node.js CLI for the MVP.

Reason: Node is common on GitHub, easy to run in GitHub Actions, and enough for filesystem checks and template copying.

Tradeoff: A richer dashboard or packaged app can come later. The first release should prove the repo-readiness workflow.

## 2026-06-02: Market the project as OperatorKit, not AGENTS.md governance

Decision: Position the repo as a practical operating layer for AI-assisted maintenance.

Reason: "AGENTS.md governance kit" is accurate but dry. "OperatorKit" is easier for maintainers, founders, and creative operators to understand.
