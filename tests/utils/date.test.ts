import { describe, expect, it } from "vitest";

import { formatDate, formatDateRange } from "@/lib/utils/date";

describe("date display utilities", () => {
  it("formats year-only values without inventing a month or day", () => {
    expect(formatDate("2022")).toBe("2022");
  });

  it("formats year-month values as MM/YYYY", () => {
    expect(formatDate("2026-01")).toBe("01/2026");
  });

  it("formats full date values as DD/MM/YYYY", () => {
    expect(formatDate("2026-12-03")).toBe("03/12/2026");
  });

  it("does not shift a date-only value through a timezone", () => {
    expect(formatDate("2024-02-29")).toBe("29/02/2024");
  });

  it("returns an empty string for missing dates", () => {
    expect(formatDate(null)).toBe("");
    expect(formatDate(undefined)).toBe("");
  });

  it("preserves unexpected values for visibility during content review", () => {
    expect(formatDate("not-a-date")).toBe("not-a-date");
  });

  it("formats current and completed date ranges at available precision", () => {
    expect(formatDateRange("2026-01", null, true)).toBe("01/2026 — Present");
    expect(formatDateRange("2022", "2026")).toBe("2022 — 2026");
    expect(formatDateRange("2024-01-01", "2025-12-31")).toBe("01/01/2024 — 31/12/2025");
  });
});
