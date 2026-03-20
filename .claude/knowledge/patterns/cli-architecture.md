# CLI Architecture Pattern

All CLIs in this workspace follow the same Clean Architecture (Ports & Adapters) pattern.

## 4-Layer Architecture

```
commands/        → Parse CLI args, dispatch to application layer
application/     → Ports (interfaces), types, error hierarchy
adapters/        → Implement ports (HTTP, console output, etc.)
infrastructure/  → Low-level utilities (HTTP client, etc.)
```

## Dependency Direction
- commands → application (allowed)
- adapters → application (allowed)
- infrastructure → nothing (standalone)
- application → nothing (pure interfaces and types)
- NEVER: application → commands, application → adapters

## Key Interfaces

### CommandModule<TInput>
```typescript
interface CommandModule<TInput = unknown> {
  name: string;           // e.g., "item:list"
  category: string;       // e.g., "Item"
  description: string;    // One-liner for help text
  help(): string;         // Detailed usage
  parse(argv: string[]): TInput;  // argv → typed input (pure)
  execute(input: TInput, context: CommandContext): Promise<void>;
}
```

### OutputPort
```typescript
interface OutputPort {
  write(message: string): void;
  writeError(message: string): void;
}
```

### Error Hierarchy
```
AppError (base, exit code 1)
├── ValidationError (exit code 2)
├── NotFoundError (exit code 3)
├── ConflictError (exit code 4)
└── ExternalToolError (exit code 5)
```

## Entry Point Pattern (cli.ts)
```typescript
#!/usr/bin/env -S node --import tsx/esm
import { createRuntime } from "./compositionRoot.js";
import { toErrorMessage, toExitCode } from "./application/errors.js";

export async function runCli(argv: string[]): Promise<void> {
  const runtime = createRuntime();
  await runtime.registry.run(argv, runtime);
}

runCli(process.argv.slice(2)).catch((error) => {
  process.stderr.write(`${toErrorMessage(error)}\n`);
  process.exit(toExitCode(error));
});
```

## Composition Root Pattern
Single `createRuntime()` function that:
1. Reads config from env vars
2. Creates HttpClient → ServiceAdapter (implements Port)
3. Creates ConsoleOutputAdapter (implements OutputPort)
4. Creates CommandRegistry, registers all commands
5. Returns Runtime { output, service, registry, config }

## Argument Parsing
Custom lightweight parser (no external deps):
- `parseArgs(tokens)` → `{ positionals, options, booleans }`
- `getOption(parsed, name)` → last value for --name
- `hasBoolean(parsed, name)` → true if --name present without value
- `assertNoUnknownOptions(parsed, allowed)` → throws ValidationError
- `assertNoMissingOptionValues(parsed, names)` → throws if --name used as boolean

## Build Pattern (scripts/build.mjs)
1. Remove dist/
2. Run tsc with tsconfig.build.json
3. Replace shebang with `#!/usr/bin/env node`
4. chmod +x the entry point
