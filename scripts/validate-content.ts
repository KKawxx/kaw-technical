import { resolve } from "node:path";
import { validateContentCollections } from "../lib/content/collection-validator";
import {
  formatValidationReport,
  formatValidationReportJson,
  getValidationExitCode,
} from "../lib/content/validation-reporter";

function showHelp(): void {
  process.stdout.write(`
KAW. Content Validation CLI

Usage:
  npm run content:validate
  npm run content:validate -- --json
  npm run content:validate -- --content-dir ./content
  npm run content:validate -- --help

Options:
  --json                 Output JSON report
  --content-dir <path>   Specify content directory
  --help                 Show this help message

Exit codes:
  0  Validation passed
  1  Validation failed or command error
`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let jsonOutput = false;
  let contentDir: string | undefined;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];

    if (arg === "--help" || arg === "-h") {
      showHelp();
      return;
    }

    if (arg === "--json") {
      jsonOutput = true;
      continue;
    }

    if (arg === "--content-dir") {
      const value = args[i + 1];

      if (!value || value.startsWith("--")) {
        throw new Error("--content-dir requires a directory path.");
      }

      contentDir = resolve(process.cwd(), value);
      i += 1;
      continue;
    }

    throw new Error(`Unknown option: ${arg}`);
  }

  const report = await validateContentCollections(
    contentDir ? { contentDir } : {},
  );

  process.stdout.write(
    jsonOutput
      ? `${formatValidationReportJson(report)}\n`
      : `${formatValidationReport(report)}\n`,
  );

  process.exitCode = getValidationExitCode(report);
}

main().catch((error: unknown) => {
  const message =
    error instanceof Error ? error.message : String(error);

  process.stderr.write(`Content validation error: ${message}\n`);
  process.exitCode = 1;
});
