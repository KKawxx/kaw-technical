import type { CollectionValidationReport } from "./collection-validator";

export function formatValidationReport(
  report: CollectionValidationReport,
): string {
  const lines: string[] = [
    "",
    "========================================",
    "       KAW. CONTENT VALIDATION",
    "========================================",
    "",
    `Status       : ${report.success ? "PASSED" : "FAILED"}`,
    `Files Scanned: ${report.filesScanned}`,
    `Total Issues : ${report.issues.length}`,
    "",
  ];

  if (report.issues.length === 0) {
    lines.push("All content collections are valid.");
  } else {
    lines.push("VALIDATION ISSUES", "----------------");

    const grouped = new Map<
      string,
      CollectionValidationReport["issues"]
    >();

    for (const issue of report.issues) {
      const existing = grouped.get(issue.file) ?? [];
      existing.push(issue);
      grouped.set(issue.file, existing);
    }

    for (const [file, issues] of grouped) {
      lines.push("", `[FILE] ${file}`);

      for (const issue of issues) {
        const location = issue.path ? ` [${issue.path}]` : "";
        lines.push(`  - ${issue.message}${location}`);
      }
    }
  }

  lines.push(
    "",
    "========================================",
    report.success
      ? "       VALIDATION COMPLETED"
      : "       VALIDATION FAILED",
    "========================================",
    "",
  );

  return lines.join("\n");
}

export function formatValidationReportJson(
  report: CollectionValidationReport,
): string {
  return JSON.stringify(report, null, 2);
}

export function getValidationExitCode(
  report: CollectionValidationReport,
): 0 | 1 {
  return report.success ? 0 : 1;
}
