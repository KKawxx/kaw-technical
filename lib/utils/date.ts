const DATE_PATTERN = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/;

/**
 * Formats date values without inventing precision:
 * YYYY -> YYYY, YYYY-MM -> MM/YYYY, YYYY-MM-DD -> DD/MM/YYYY.
 */
export function formatDate(value: string | null | undefined): string {
  if (!value) return "";

  const match = DATE_PATTERN.exec(value);
  if (!match) return value;

  const [, year, month, day] = match;
  if (!month) return year;
  if (!day) return month + "/" + year;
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
