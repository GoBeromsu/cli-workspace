// Synced from cli-boiler-template — DO NOT EDIT

import type { OutputPort } from "../application/ports.js";

// Project-specific: extend this interface with your service port
export interface CommandContext {
  output: OutputPort;
  // Example: myService: MyServicePort;
}

export interface CommandModule<TInput = unknown> {
  name: string;
  category: string;
  description: string;
  help(context?: CommandContext): string;
  parse(argv: string[], context?: CommandContext): TInput;
  execute(input: TInput, context: CommandContext): Promise<void>;
}
