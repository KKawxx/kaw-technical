const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Formats a date-only value without converting it through the local timezone.
 * Stored values use YYYY-MM-DD; the public display uses DD/MM/YYYY.
 */
export function formatDate(value: string | null | undefined): string {
  if (!value) return "";

  const match = DATE_ONLY_PATTERN.exec(value);
  if (!match) return value;

  const [, year, month, day] = match;
  return day + "/" + month + "/" + year;
}

export function formatDateRange(
  startDate: string,
  endDate: string | null,
  current = false,
): string {
  const end = current ? "Present" : formatDate(endDate);
  return formatDate(startDate) + " — " + (end || "—");
}
