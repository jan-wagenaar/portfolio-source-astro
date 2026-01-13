const formatter = new Intl.DateTimeFormat("nl-NL");

export function formatDate(date: Date): string {
  let formattedDate = "";
  try {
    formattedDate = formatter.format(date);
  } catch (e) {
    console.error("Error formatting date:", e);
  }
  return formattedDate;
}

export function formatMonthYear(date: Date): string {
  const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
  });
  let formattedDate = "";
  try {
    formattedDate = monthYearFormatter.format(date);
  } catch (e) {
    console.error("Error formatting month and year:", e);
  }
  return formattedDate;
}
