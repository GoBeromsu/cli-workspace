import type { OutputPort } from "./application/ports.js";
import { ConsoleOutputAdapter } from "./adapters/output/ConsoleOutputAdapter.js";
import { CommandRegistry } from "./commands/CommandRegistry.js";
// Import your commands here
// import { ExampleCommand } from "./commands/_exampleCommand.js";

export interface Runtime {
  output: OutputPort;
  // Add your service port here
  registry: CommandRegistry;
}

export function createRuntime(): Runtime {
  // Load config from env vars
  // const config = { ... };

  // Create adapters
  // const http = new NodeHttpClient();
  // const myService = new HttpMyServiceAdapter(http, config.baseUrl);
  const output = new ConsoleOutputAdapter();

  // Create registry and register commands
  const registry = new CommandRegistry();
  // registry.register(new ExampleCommand());

  return { output, registry };
}
