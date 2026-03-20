import { describe, it, expect } from "vitest";
import {
  AppError,
  ValidationError,
  NotFoundError,
  ConflictError,
  ExternalToolError,
  toExitCode,
  toErrorMessage,
} from "../src/application/errors.js";

describe("Error hierarchy", () => {
  it("ValidationError has exit code 2", () => {
    const err = new ValidationError("bad input");
    expect(err.exitCode).toBe(2);
    expect(err.code).toBe("VALIDATION_ERROR");
    expect(err).toBeInstanceOf(AppError);
  });

  it("NotFoundError has exit code 3", () => {
    const err = new NotFoundError("missing");
    expect(err.exitCode).toBe(3);
    expect(err.code).toBe("NOT_FOUND");
  });

  it("ConflictError has exit code 4", () => {
    const err = new ConflictError("conflict");
    expect(err.exitCode).toBe(4);
    expect(err.code).toBe("CONFLICT");
  });

  it("ExternalToolError has exit code 5", () => {
    const err = new ExternalToolError("failed");
    expect(err.exitCode).toBe(5);
    expect(err.code).toBe("EXTERNAL_TOOL_ERROR");
  });

  it("toExitCode returns exitCode for AppError", () => {
    expect(toExitCode(new ValidationError("x"))).toBe(2);
  });

  it("toExitCode returns 1 for unknown errors", () => {
    expect(toExitCode(new Error("x"))).toBe(1);
    expect(toExitCode("string")).toBe(1);
  });

  it("toErrorMessage extracts message", () => {
    expect(toErrorMessage(new Error("hello"))).toBe("hello");
    expect(toErrorMessage("raw")).toBe("raw");
  });
});
