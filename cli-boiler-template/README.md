# cli-boiler-template

Boilerplate template for building CLI tools with Clean Architecture (Ports & Adapters). This is the source of truth for shared code across all CLIs in [cli-workspace](https://github.com/GoBeromsu/cli-workspace).

## Quick Start

```bash
# 1. Copy the template
cp -r cli-boiler-template my-new-cli
cd my-new-cli && git init

# 2. Customize
#    - package.json: name, bin, description
#    - src/commands/CommandRegistry.ts: CATEGORY_ORDER, CLI_NAME
#    - src/application/ports.ts: add your service port interface
#    - src/commands/types.ts: extend CommandContext with your port

# 3. Build your CLI
#    - Implement adapter in src/adapters/
#    - Add commands in src/commands/
#    - Wire in src/compositionRoot.ts

# 4. Verify
pnpm install && pnpm check && pnpm test && pnpm build
```

## Architecture

```
src/
├── cli.ts                  # Entry point (shebang + error handling)
├── compositionRoot.ts      # Manual DI wiring
├── commands/               # CommandModule implementations
│   ├── types.ts            # CommandModule<TInput>, CommandContext
│   ├── CommandRegistry.ts  # Dispatch + help text
│   └── helpers.ts          # renderJson, parseIntOption, etc.
├── application/            # Pure interfaces and types
│   ├── ports.ts            # OutputPort + your service port
│   ├── types.ts            # JsonValue, config types
│   └── errors.ts           # AppError hierarchy (exit codes 1-5)
├── adapters/               # Port implementations
│   └── output/
│       └── ConsoleOutputAdapter.ts
├── infrastructure/         # Low-level utilities
│   └── httpClient.ts       # HttpClient + NodeHttpClient
└── utils/
    └── args.ts             # Custom argv parser (no deps)
```

## Synced Files

Files marked with `// Synced from cli-boiler-template — DO NOT EDIT` are managed by this template. Changes should be made here first, then propagated:

| File | Purpose |
|------|---------|
| `src/application/errors.ts` | Error hierarchy (exit codes 2-5) |
| `src/application/types.ts` | JsonValue type |
| `src/commands/helpers.ts` | renderJson, parseIntOption, ensureNoPositionals |
| `src/adapters/output/ConsoleOutputAdapter.ts` | stdout/stderr adapter |
| `src/infrastructure/httpClient.ts` | Native fetch wrapper |
| `src/utils/args.ts` | Custom arg parser |
| `scripts/build.mjs` | tsc + shebang injection |
| `vitest.config.ts` | Test config |

```bash
pnpm sync:check   # Detect drift in downstream CLIs
pnpm sync:apply   # Push template changes to all CLIs
```

## CLIs Using This Template

| CLI | Binary | Status |
|-----|--------|--------|
| [zotero-cli](https://github.com/GoBeromsu/zotero-cli) | `zt` | Active |
| [devonthink-cli](https://github.com/GoBeromsu/devonthink-cli) | `dt` | Active |
| [eagle-cli](https://github.com/GoBeromsu/eagle-cli) | `eg` | Active |

## License

MIT
