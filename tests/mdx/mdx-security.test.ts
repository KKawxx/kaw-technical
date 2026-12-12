import { describe, expect, it } from "vitest";

import {
  validateMdxSource,
} from "@/lib/mdx/mdx-security";

describe("MDX Security", () => {
  it("accepts ordinary Markdown", () => {
    const result = validateMdxSource(
      "# Network Basics\n\nA simple network guide.",
    );

    expect(result.success).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("accepts fenced configuration examples", () => {
    const result = validateMdxSource(
      [
        "# Cisco",
        "",
        "```text",
        "interface GigabitEthernet0/1",
        "description VLAN { example }",
        "```",
      ].join("\n"),
    );

    expect(result.success).toBe(true);
  });

  it("accepts GFM tables and task lists", () => {
    const result = validateMdxSource(
      [
        "| VLAN | Purpose |",
        "| --- | --- |",
        "| 10 | Users |",
        "",
        "- [x] Configure switch",
      ].join("\n"),
    );

    expect(result.success).toBe(true);
  });

  it("rejects import statements", () => {
    const result = validateMdxSource(
      'import Something from "somewhere";',
    );

    expect(result.success).toBe(false);
  });

  it("rejects export statements", () => {
    const result = validateMdxSource(
      "export const value = 1;",
    );

    expect(result.success).toBe(false);
  });

  it("rejects JSX elements", () => {
    const result = validateMdxSource(
      "<script>alert(1)</script>",
    );

    expect(result.success).toBe(false);
  });

  it("rejects MDX expressions", () => {
    const result = validateMdxSource(
      "{process.env.SECRET}",
    );

    expect(result.success).toBe(false);
  });

  it("rejects JavaScript URLs", () => {
    const result = validateMdxSource(
      "[click](javascript:alert(1))",
    );

    expect(result.success).toBe(false);
  });

  it("does not reject import text inside fenced code", () => {
    const result = validateMdxSource(
      [
        "```javascript",
        'import React from "react";',
        "```",
      ].join("\n"),
    );

    expect(result.success).toBe(true);
  });

  it("rejects non-string input", () => {
    const result = validateMdxSource(
      null as unknown as string,
    );

    expect(result.success).toBe(false);
  });
});
