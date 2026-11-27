"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { sendContact } from "@/app/actions/contact";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import {
  initialContactState,
  mailtoHref,
  type ContactField,
  type ContactState,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

const copy = site.contact;
type Values = Record<ContactField, string>;
const empty: Values = { name: "", email: "", subject: "", message: "" };

const ease = [0.16, 1, 0.3, 1] as const;

const control =
  "peer block w-full rounded-xl border border-border bg-bg/60 px-4 pb-2.5 pt-6 text-[0.95rem] text-text outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-transparent hover:border-white/15 focus:border-accent/70 focus:bg-bg/80 focus:shadow-[0_0_0_4px_rgba(124,92,255,0.15),0_10px_40px_-12px_rgba(124,92,255,0.55)] aria-invalid:border-accent-3/70";

const floatingLabel =
  "pointer-events-none absolute left-4 top-4 origin-left text-[0.95rem] text-muted transition-transform duration-300 ease-(--ease-out-expo) peer-focus:-translate-y-2.5 peer-focus:scale-[0.78] peer-focus:text-accent peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-[0.78]";

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("relative", className)}>
      {children}
      <label htmlFor={id} className={floatingLabel}>
        {label}
      </label>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-1.5 pl-1 text-sm text-accent-3"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function SuccessCheck() {
  const reduced = useReducedMotion();
  const draw = (delay: number) => ({
    initial: { pathLength: reduced ? 1 : 0 },
    animate: { pathLength: 1 },
    transition: { duration: reduced ? 0 : 0.7, ease, delay },
  });
  return (
    <svg viewBox="0 0 64 64" className="size-20" aria-hidden="true">
      <defs>
        <linearGradient id="check-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <motion.circle cx="32" cy="32" r="29" fill="none" stroke="url(#check-grad)" strokeWidth="2.5" {...draw(0)} />
      <motion.path
        d="M20 33 l8 8 l16 -18"
        fill="none"
        stroke="url(#check-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...draw(0.45)}
      />
    </svg>
  );
}

/** Validated contact form → Server Action (Resend), degrading to a prefilled `mailto:`. */
export function ContactForm() {
  const uid = useId();
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    subject: `${uid}-subject`,
    message: `${uid}-message`,
    honeypot: `${uid}-company`,
    status: `${uid}-status`,
  };
  const [values, setValues] = useState<Values>(empty);
  const [clientErrors, setClientErrors] = useState<ContactState["fieldErrors"]>({});
  const [startedAt, setStartedAt] = useState(0);
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);
  const handled = useRef<ContactState | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- timestamp must come from the client clock after hydration
    setStartedAt(Date.now());
  }, []);

  // Server says no mail provider → open the user's email app with their message prefilled.
  useEffect(() => {
    if (state.fallback === "mailto" && handled.current !== state) {
      handled.current = state;
      window.location.href = mailtoHref(profile.email, values);
    }
  }, [state, values]);

  const current = state === dismissed ? initialContactState : state;
  const fieldErrors = { ...current.fieldErrors, ...clientErrors };
  const success = current.ok;

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const key = e.target.name as ContactField;
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (fieldErrors[key]) setClientErrors((errs) => ({ ...errs, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    // zod is loaded on first submit only, keeping it out of the initial bundle.
    const { validateContact } = await import("@/lib/contactSchema");
    const { fieldErrors: errs } = validateContact(values);
    if (errs) {
      setClientErrors(errs);
      const first = (Object.keys(errs) as ContactField[])[0];
      if (first) document.getElementById(ids[first])?.focus();
      return;
    }
    setClientErrors({});
    startTransition(() => formAction(fd));
  };

  const reset = () => {
    setValues(empty);
    setClientErrors({});
    setDismissed(state);
    setStartedAt(Date.now());
    requestAnimationFrame(() => document.getElementById(ids.name)?.focus());
  };

  const describedBy = (f: ContactField) => (fieldErrors[f] ? `${ids[f]}-error` : undefined);

  return (
    <div className="relative min-h-[34rem]">
      <AnimatePresence mode="wait" initial={false}>
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex min-h-[34rem] flex-col items-center justify-center gap-5 text-center"
          >
            <SuccessCheck />
            <div>
              <h3 className="font-display text-2xl font-semibold text-text">{copy.successTitle}</h3>
              <p className="mt-2 text-muted">{copy.success}</p>
            </div>
            <button
              type="button"
              onClick={reset}
              data-cursor="link"
              className="mt-2 rounded-full hairline px-5 py-2.5 text-sm text-text transition-[border-color,background-color] duration-300 hover:border-accent/60 hover:bg-elevated"
            >
              {copy.sendAnother}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            aria-label={copy.formLabel}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}
            className="flex flex-col gap-4"
          >
            <h3 className="mb-2 font-display text-xl font-semibold text-text">{copy.formTitle}</h3>

            {/* Anti-spam: honeypot + time-to-submit */}
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor={ids.honeypot}>{copy.fields.honeypot}</label>
              <input id={ids.honeypot} name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
            <input type="hidden" name="startedAt" value={startedAt} />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id={ids.name} label={copy.fields.name} error={fieldErrors.name}>
                <input
                  id={ids.name}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={copy.fields.name}
                  required
                  maxLength={80}
                  value={values.name}
                  onChange={onChange}
                  aria-invalid={fieldErrors.name ? true : undefined}
                  aria-describedby={describedBy("name")}
                  className={control}
                />
              </Field>
              <Field id={ids.email} label={copy.fields.email} error={fieldErrors.email}>
                <input
                  id={ids.email}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={copy.fields.email}
                  required
                  value={values.email}
                  onChange={onChange}
                  aria-invalid={fieldErrors.email ? true : undefined}
                  aria-describedby={describedBy("email")}
                  className={control}
                />
              </Field>
            </div>

            <Field id={ids.subject} label={copy.fields.subject} error={fieldErrors.subject}>
              <select
                id={ids.subject}
                name="subject"
                required
                value={values.subject}
                onChange={onChange}
                aria-invalid={fieldErrors.subject ? true : undefined}
                aria-describedby={describedBy("subject")}
                className={cn(control, "appearance-none pr-10", !values.subject && "text-transparent")}
              >
                <option value="" disabled hidden />
                {copy.subjects.map((s) => (
                  <option key={s} value={s} className="bg-elevated text-text">
                    {s}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-5 size-2 rotate-45 border-b border-r border-muted"
              />
              {/* `select` never matches :placeholder-shown, so its label stays floated. */}
            </Field>

            <Field id={ids.message} label={copy.fields.message} error={fieldErrors.message}>
              <textarea
                id={ids.message}
                name="message"
                rows={6}
                placeholder={copy.fields.message}
                required
                maxLength={2000}
                value={values.message}
                onChange={onChange}
                aria-invalid={fieldErrors.message ? true : undefined}
                aria-describedby={describedBy("message")}
                data-lenis-prevent
                className={cn(control, "min-h-40 resize-y")}
              />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[0.7rem] text-muted/70">
                {values.message.length}/2000
              </span>
            </Field>

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <MagneticWrap strength={0.25}>
                <button
                  type="submit"
                  disabled={pending}
                  data-cursor="link"
                  className="btn-shine group relative inline-flex h-13 items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-signature px-8 font-medium tracking-tight text-white shadow-[0_8px_30px_-12px_rgba(124,92,255,0.8)] transition-[transform,box-shadow] duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5 hover:glow disabled:cursor-wait disabled:opacity-80"
                >
                  <span className="relative z-10">{pending ? copy.sending : copy.submit}</span>
                  <span className="relative z-10" aria-hidden="true">
                    {pending ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    )}
                  </span>
                </button>
              </MagneticWrap>
            </div>

            <div id={ids.status} role="status" aria-live="polite" className="min-h-6 text-sm">
              {current.fallback === "mailto" ? (
                <p className="text-muted">
                  {current.error ? `${current.error} ` : ""}
                  {copy.fallback}{" "}
                  <a
                    href={mailtoHref(profile.email, values)}
                    className="inline-flex items-center gap-1 text-accent-2 underline-offset-4 hover:underline"
                  >
                    <Mail aria-hidden="true" className="size-3.5" />
                    {copy.fallbackLink}
                  </a>
                </p>
              ) : current.error ? (
                <p role="alert" className="text-accent-3">
                  {current.error}
                </p>
              ) : null}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
      {/* Announce success for screen readers (the form region is replaced). */}
      <p className="sr-only" aria-live="polite">
        {success ? `${copy.successTitle}. ${copy.success}` : ""}
      </p>
    </div>
  );
}
