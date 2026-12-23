const DATE_ONLY_PATTERN = /^(\\d{4})-(\\d{2})-(\\d{2})$/;

function getDateParts(value: string) {
  const match = DATE_ONLY_PATTERN.exec(value);
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

function formatMonthYear(value: string): string {
  const parts = getDateParts(value);
  if (!parts) return value;
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(parts.year, parts.month - 1, parts.day)));
}

/**
 * Formats a date-only value without converting it through the local timezone.
 * Stored values use YYYY-MM-DD; the public display uses DD/MM/YYYY.
 */
export function formatDate(value: string | null | undefined): string {
  if (!value) return "";

  const parts = getDateParts(value);
  if (!parts) return value;

  return String(parts.day).padStart(2, "0") + "/" +
    String(parts.month).padStart(2, "0") + "/" + parts.year;
}

/**
 * Date ranges are displayed at month precision. For education entries, use
 * January 1 as a year-only marker on both ends to display just the years.
 */
export function formatDateRange(
  startDate: string,
  endDate: string | null,
  current = false,
): string {
  const startParts = getDateParts(startDate);
  const endParts = endDate ? getDateParts(endDate) : null;
  const yearOnly = !current &&
    startParts?.month === 1 && startParts.day === 1 &&
    endParts?.month === 1 && endParts.day === 1;

  if (yearOnly && startParts && endParts) {
    return startParts.year + " — " + endParts.year;
  }

  const start = formatMonthYear(startDate);
  const end = current ? "Present" : (endDate ? formatMonthYear(endDate) : "—");
  return start + " — " + end;
}
