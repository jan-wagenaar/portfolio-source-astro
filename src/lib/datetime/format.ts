const formatter = new Intl.DateTimeFormat("nl-NL");
const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
});

function isValidDate(date: Date): boolean {
  return date instanceof Date && !Number.isNaN(date.getTime());
}

export function formatDate(date: Date): string {
  if (!isValidDate(date)) {
    console.error("Error formatting date: invalid Date object");
    return "";
  }

  return formatter.format(date);
}

export function formatMonthYear(date: Date): string {
  if (!isValidDate(date)) {
    console.error("Error formatting month and year: invalid Date object");
    return "";
  }

  return monthYearFormatter.format(date);
}
