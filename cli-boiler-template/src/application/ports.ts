// Synced from cli-boiler-template — DO NOT EDIT

export interface OutputPort {
  write(message: string): void;
  writeError(message: string): void;
}

// Project-specific ports go here.
// Example:
// export interface MyServicePort {
//   getItems(): Promise<JsonValue>;
// }
