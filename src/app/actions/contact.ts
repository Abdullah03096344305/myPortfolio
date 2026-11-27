"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { contactValuesFrom, type ContactState } from "@/lib/contact";
import { validateContact } from "@/lib/contactSchema";

const copy = site.contact;

/** Minimum time a human needs to fill the form (ms). */
const MIN_FILL_MS = 3000;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 3;

// Light, per-instance guard. Fluid Compute reuses instances, so this catches casual bursts;
// it is not a substitute for a shared store.
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) {
    for (const [k, ts] of hits) if (ts.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return false;
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot filled → pretend success so bots learn nothing.
  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot.length > 0) return { ok: true };

  const startedAt = Number(formData.get("startedAt"));
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return { ok: false, error: copy.errors.tooFast };
  }

  const { data, fieldErrors } = validateContact(contactValuesFrom(formData));
  if (!data) return { ok: false, fieldErrors };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) return { ok: false, error: copy.errors.rateLimited };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, fallback: "mailto" };

  const { name, email, subject, message } = data;
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || profile.email,
      replyTo: email,
      subject: `${copy.emailSubjectPrefix} ${subject} — ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    });
    if (error) {
      console.error("[contact] resend error:", error.name, error.message);
      return { ok: false, error: copy.errors.generic, fallback: "mailto" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] send failed:", err instanceof Error ? err.message : err);
    return { ok: false, error: copy.errors.generic, fallback: "mailto" };
  }
}
