import { site } from "@/data/site";

const copy = site.contact;

export const contactFields = ["name", "email", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];

export interface ContactState {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  /** Server has no mail provider configured: the client should open a prefilled `mailto:`. */
  fallback?: "mailto";
}

export const initialContactState: ContactState = { ok: false };

/** Values pulled from FormData (missing → empty string). */
export function contactValuesFrom(formData: FormData): Record<ContactField, string> {
  const get = (k: string) => {
    const v = formData.get(k);
    return typeof v === "string" ? v : "";
  };
  return { name: get("name"), email: get("email"), subject: get("subject"), message: get("message") };
}

export function mailtoHref(to: string, values: Record<ContactField, string>): string {
  const subject = `${copy.emailSubjectPrefix} ${values.subject || copy.subjects[0]} — ${values.name}`.trim();
  const body = `${values.message}\n\n— ${values.name}${values.email ? ` (${values.email})` : ""}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
