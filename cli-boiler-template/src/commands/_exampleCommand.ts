// Example command — copy and adapt for new commands.
// Delete this file in your project.

import type { JsonValue } from "../application/types.js";
import {
  assertNoUnknownOptions,
  parseArgs,
} from "../utils/args.js";
import { ensureNoPositionals, renderJson } from "./helpers.js";
import type { CommandContext, CommandModule } from "./types.js";

interface ExampleInput {}

export class ExampleCommand implements CommandModule<ExampleInput> {
  readonly name = "example";
  readonly category = "Other";
  readonly description = "An example command.";

  help(): string {
    return [
      "Usage: mycli example",
      "",
      "An example command that does nothing useful.",
    ].join("\n");
  }

  parse(argv: string[]): ExampleInput {
    const parsed = parseArgs(argv);
    assertNoUnknownOptions(parsed, []);
    ensureNoPositionals(parsed, "example");
    return {};
  }

  async execute(_input: ExampleInput, context: CommandContext): Promise<void> {
    const result: JsonValue = { message: "Hello from example command" };
    context.output.write(renderJson(result));
  }
}
