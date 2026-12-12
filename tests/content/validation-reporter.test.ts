import { describe, expect, it } from "vitest";
import {
  formatValidationReport,
  formatValidationReportJson,
  getValidationExitCode,
} from "@/lib/content/validation-reporter";
import type { CollectionValidationReport } from "@/lib/content/collection-validator";

describe("Validation Reporter", () => {
  const validReport: CollectionValidationReport = {
    success: true,
    filesScanned: 10,
    issues: [],
  };

  const invalidReport: CollectionValidationReport = {
    success: false,
    filesScanned: 8,
    issues: [
      {
        file: "knowledge/vlan-basics.mdx",
        path: "tags",
        message: 'Unknown tag ID "unknown-tag"',
      },
      {
        file: "projects/network-lab.mdx",
        path: "id",
        message: 'Duplicate ID "project-001"',
      },
      {
        file: "knowledge/another-note.mdx",
        path: "slug",
        message: 'Duplicate slug "understanding-vlan"',
      },
    ],
  };

  it("formats a successful validation report", () => {
    const output = formatValidationReport(validReport);

    expect(output).toContain("PASSED");
    expect(output).toContain("Files Scanned: 10");
    expect(output).toContain("Total Issues : 0");
  });

  it("reports that all collections are valid", () => {
    expect(formatValidationReport(validReport)).toContain(
      "All content collections are valid.",
    );
  });

  it("formats a failed validation report", () => {
    const output = formatValidationReport(invalidReport);

    expect(output).toContain("FAILED");
    expect(output).toContain("Files Scanned: 8");
    expect(output).toContain("Total Issues : 3");
  });

  it("includes the affected filenames", () => {
    const output = formatValidationReport(invalidReport);

    expect(output).toContain("knowledge/vlan-basics.mdx");
    expect(output).toContain("projects/network-lab.mdx");
  });

  it("includes issue messages", () => {
    const output = formatValidationReport(invalidReport);

    expect(output).toContain('Unknown tag ID "unknown-tag"');
    expect(output).toContain('Duplicate ID "project-001"');
  });

  it("includes issue paths", () => {
    expect(formatValidationReport(invalidReport)).toContain("[tags]");
  });

  it("groups issues by filename", () => {
    const output = formatValidationReport(invalidReport);
    const firstFile = output.indexOf("[FILE] knowledge/vlan-basics.mdx");
    const secondFile = output.indexOf("[FILE] projects/network-lab.mdx");

    expect(firstFile).toBeGreaterThan(-1);
    expect(secondFile).toBeGreaterThan(firstFile);
  });

  it("formats report as valid JSON", () => {
    const output = formatValidationReportJson(invalidReport);

    expect(() => JSON.parse(output)).not.toThrow();
  });

  it("preserves report data in JSON output", () => {
    const output = JSON.parse(
      formatValidationReportJson(invalidReport),
    ) as CollectionValidationReport;

    expect(output.filesScanned).toBe(8);
    expect(output.issues).toHaveLength(3);
  });

  it("returns exit code 0 for successful validation", () => {
    expect(getValidationExitCode(validReport)).toBe(0);
  });

  it("returns exit code 1 for failed validation", () => {
    expect(getValidationExitCode(invalidReport)).toBe(1);
  });
});
