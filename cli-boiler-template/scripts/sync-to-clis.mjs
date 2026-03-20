#!/usr/bin/env node

/**
 * Synchronize shared files from cli-boiler-template to CLI projects.
 *
 * Usage:
 *   node scripts/sync-to-clis.mjs --check    # Check for drift (CI)
 *   node scripts/sync-to-clis.mjs --apply    # Apply sync
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspace = path.resolve(root, "..");

const SYNC_MARKER = "// Synced from cli-boiler-template — DO NOT EDIT";

const SYNC_FILES = [
  "src/application/errors.ts",
  "src/application/types.ts",
  "src/commands/helpers.ts",
  "src/adapters/output/ConsoleOutputAdapter.ts",
  "src/infrastructure/httpClient.ts",
  "src/utils/args.ts",
  "scripts/build.mjs",
  "vitest.config.ts",
];

const CLI_DIRS = [
  "zotero-cli",
  "devonthink cli",
  "eagle-cli",
];

const mode = process.argv[2];
if (mode !== "--check" && mode !== "--apply") {
  console.error("Usage: sync-to-clis.mjs --check | --apply");
  process.exit(1);
}

let driftCount = 0;

for (const cli of CLI_DIRS) {
  for (const file of SYNC_FILES) {
    const templatePath = path.resolve(root, file);
    const targetPath = path.resolve(workspace, cli, file);

    let templateContent;
    try {
      templateContent = await readFile(templatePath, "utf8");
    } catch {
      continue; // Template file doesn't exist
    }

    let targetContent;
    try {
      targetContent = await readFile(targetPath, "utf8");
    } catch {
      if (mode === "--check") {
        console.log(`MISSING: ${cli}/${file}`);
        driftCount++;
      }
      if (mode === "--apply") {
        await writeFile(targetPath, templateContent);
        console.log(`CREATED: ${cli}/${file}`);
      }
      continue;
    }

    // Only sync files that have the marker
    if (!targetContent.includes(SYNC_MARKER) && !templateContent.includes(SYNC_MARKER)) {
      continue;
    }

    if (targetContent !== templateContent) {
      if (mode === "--check") {
        console.log(`DRIFT: ${cli}/${file}`);
        driftCount++;
      }
      if (mode === "--apply") {
        await writeFile(targetPath, templateContent);
        console.log(`SYNCED: ${cli}/${file}`);
      }
    }
  }
}

if (mode === "--check" && driftCount > 0) {
  console.log(`\n${driftCount} file(s) out of sync. Run: node scripts/sync-to-clis.mjs --apply`);
  process.exit(1);
}

if (mode === "--check" && driftCount === 0) {
  console.log("All synced files are up to date.");
}
