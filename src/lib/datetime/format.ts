const formatter = new Intl.DateTimeFormat("nl-NL");

export default function formatDate(dateString: string): string {
  let formattedDate = "";
  try {
    const parsedDate = new Date(dateString);
    formattedDate = formatter.format(parsedDate);
  } catch (e) {
    console.error("Error formatting date:", e);
  }
  return formattedDate;
}
