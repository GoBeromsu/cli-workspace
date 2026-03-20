# Agent Team

## Team Structure

| Agent | Role | Model | Owns |
|-------|------|-------|------|
| cli-developer | Implementation | sonnet | src/, scripts/, package.json, tsconfig* |
| cli-researcher | API docs & specs | sonnet | docs/, ARCHITECTURE.md |
| cli-qa | Testing & review | opus | test/, vitest.config* |

## Orchestrator (You)

The human or top-level Claude session acts as orchestrator:
- Assigns tasks to agents
- Resolves cross-agent conflicts
- Makes architectural decisions
- Manages git operations

## Agent Communication

Agents communicate through files:
- Researcher writes type drafts → Developer refines and implements
- Developer writes code → QA writes tests and reviews
- QA finds issues → Developer fixes

## Projects

| CLI | Binary | Status | Repository |
|-----|--------|--------|------------|
| zotero-cli | `zt` | Active | github.com/GoBeromsu/zotero-cli |
| devonthink-cli | `dt` | Active | github.com/GoBeromsu/devonthink-cli |
| eagle-cli | `eg` | Building | (Phase 3) |

## Shared Infrastructure

- `cli-boiler-template/` — Source of truth for shared code
- `.claude/knowledge/patterns/` — Architecture documentation
- `.claude/skills/cli-sync/` — Template sync tooling
