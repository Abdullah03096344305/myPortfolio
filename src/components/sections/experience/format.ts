const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

/** "03/2026" → "2026-03" (for `<time dateTime>`). */
export function toDateTime(mmYyyy: string): string {
  const [mm, yyyy] = mmYyyy.split("/");
  return `${yyyy}-${mm.padStart(2, "0")}`;
}

/** "03/2026" → "Mar 2026". */
export function toLabel(mmYyyy: string): string {
  const [mm, yyyy] = mmYyyy.split("/");
  return `${month.format(new Date(Date.UTC(Number(yyyy), Number(mm) - 1, 1)))} ${yyyy}`;
}

/** Splits text into plain and "metric" pieces (numbers ending in + or %, e.g. 5,000+ / 12%). */
export function splitMetrics(text: string): { text: string; metric: boolean }[] {
  return text
    .split(/(\d[\d,.]*(?:\+|%))/g)
    .filter(Boolean)
    .map((part) => ({ text: part, metric: /^\d[\d,.]*(?:\+|%)$/.test(part) }));
}
