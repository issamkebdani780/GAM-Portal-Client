// Dates are stored in UTC and always shown as DD/MM/YYYY in Algiers time,
// with Latin digits in both French and Arabic (as used in Algeria).
const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Africa/Algiers",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
