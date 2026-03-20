# Architecture

## Layers

1. **commands/** — CLI argument parsing and dispatch
2. **application/** — Port interfaces, types, error hierarchy (pure, no deps)
3. **adapters/** — Port implementations (HTTP, console)
4. **infrastructure/** — Low-level utilities (HTTP client)

## Dependency Rule

Dependencies flow inward only:
- commands → application (allowed)
- adapters → application (allowed)
- infrastructure → nothing
- application → nothing

## Key Patterns

- CommandModule<TInput>: parse/execute separation
- Composition Root: manual DI via createRuntime()
- Custom arg parser (no external deps)
- Error hierarchy with exit codes
