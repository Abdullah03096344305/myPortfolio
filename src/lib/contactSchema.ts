import { z } from "zod";
import { site } from "@/data/site";
import { contactFields, type ContactField, type ContactState } from "./contact";

const copy = site.contact;

/**
 * Shared by the client (instant feedback) and the server action (source of truth).
 * Kept apart from `contact.ts` so the client can lazy-load zod on first submit.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, copy.errors.name).max(80, copy.errors.name),
  email: z.email(copy.errors.email),
  subject: z.enum(copy.subjects, { error: copy.errors.subject }),
  message: z.string().trim().min(10, copy.errors.message).max(2000, copy.errors.message),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Validates; returns the first error message per field, or `null` when valid. */
export function validateContact(values: Record<ContactField, string>) {
  const parsed = contactSchema.safeParse(values);
  if (parsed.success) return { data: parsed.data, fieldErrors: null };
  const flat = z.flattenError(parsed.error).fieldErrors;
  const fieldErrors: NonNullable<ContactState["fieldErrors"]> = {};
  for (const f of contactFields) {
    const msg = flat[f]?.[0];
    if (msg) fieldErrors[f] = msg;
  }
  return { data: null, fieldErrors };
}
