# cli-workspace

Monorepo workspace for CLI tools built with Clean Architecture (Ports & Adapters).

## Architecture Rules

### 4-Layer Structure (all CLIs)
```
commands/        → CLI arg parsing + dispatch
application/     → Ports, types, errors (pure, no dependencies)
adapters/        → Port implementations (HTTP, console, etc.)
infrastructure/  → Low-level utilities (HTTP client)
```

### Dependency Direction
- Inward only: commands → application ← adapters
- NEVER: application → commands or adapters

### Independence Principle
Each CLI is a fully independent repository. It must:
- Build and test without the workspace
- Have zero knowledge of other CLIs
- Contain all its own dependencies and configuration

The workspace is just a submodule container + team configuration layer.

### Shared Code
Common code lives in `cli-boiler-template/` and is **copied** (not imported) to each CLI.
Files managed by the template have a marker comment: `// Synced from cli-boiler-template — DO NOT EDIT`

## Code Conventions

### CommandModule<TInput> Interface
Every command must implement:
- `name`: unique identifier (e.g., "item:list")
- `category`: for help grouping
- `description`: one-liner
- `help()`: detailed usage with examples
- `parse(argv)`: pure function, argv → typed input
- `execute(input, context)`: async, uses context ports

### Error Hierarchy
```
AppError (exit 1) → ValidationError (2) | NotFoundError (3) | ConflictError (4) | ExternalToolError (5)
```

### Zero Runtime Dependencies
- No commander.js, yargs, chalk, ora, etc.
- Custom arg parser in utils/args.ts
- Native Node.js fetch for HTTP
- Only devDependencies: typescript, tsx, vitest, @types/node

## Team

See [AGENTS.md](AGENTS.md) for agent team configuration.

### Workflow
1. **Researcher** gathers API docs → docs/, types draft
2. **Developer** implements commands, adapters, infrastructure
3. **QA** writes tests, reviews architecture compliance

## Git & Release

### Branching
- `main` — stable, all tests pass
- `feat/*` — feature branches
- `fix/*` — bug fix branches

### Before Merge
```bash
pnpm lint && pnpm test && pnpm build
```

### Release
```bash
pnpm release:check  # lint + test + build + pack check
```

@AGENTS.md
