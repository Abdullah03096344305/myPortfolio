"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import type { SocialKey } from "@/data/types";
import { SocialIcon } from "@/components/ui/SocialIcon";

const copy = site.contact;

interface Method {
  key: string;
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
  external?: boolean;
}

const strip = (href: string) => href.replace(/^(mailto:|tel:|https?:\/\/(www\.)?)/, "").replace(/\/$/, "");

function socialHref(key: SocialKey) {
  return profile.socials.find((s) => s.key === key)?.href;
}

function buildMethods(): Method[] {
  const linkedin = socialHref("linkedin");
  const github = socialHref("github");
  const methods: (Method | null)[] = [
    { key: "email", label: copy.methods.email, value: profile.email, href: `mailto:${profile.email}`, icon: <SocialIcon name="email" /> },
    {
      key: "phone",
      label: copy.methods.phone,
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
      icon: <SocialIcon name="phone" />,
    },
    linkedin
      ? { key: "linkedin", label: copy.methods.linkedin, value: strip(linkedin), href: linkedin, icon: <SocialIcon name="linkedin" />, external: true }
      : null,
    github ? { key: "github", label: copy.methods.github, value: strip(github), href: github, icon: <SocialIcon name="github" />, external: true } : null,
    { key: "location", label: copy.methods.location, value: profile.location, icon: <MapPin className="size-[18px]" aria-hidden="true" /> },
  ];
  return methods.filter((m): m is Method => m !== null);
}

function Row({ m, trailing }: { m: Method; trailing?: ReactNode }) {
  const body = (
    <>
      {/* Fill wipes in from the left on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-accent/15 via-elevated to-elevated [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-500 ease-(--ease-out-expo) group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]"
      />
      <span className="grid size-11 shrink-0 place-items-center rounded-full hairline bg-surface text-muted transition-colors duration-300 group-hover:border-accent/40 group-hover:text-text">
        {m.icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">{m.label}</span>
        <span className="block truncate font-display text-lg text-text md:text-xl">{m.value}</span>
      </span>
      {m.href && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 text-muted transition-transform duration-500 ease-(--ease-out-expo) group-hover:rotate-45 group-hover:text-accent-2"
        />
      )}
    </>
  );
  const rowClass =
    "group relative isolate flex flex-1 items-center gap-4 overflow-hidden rounded-2xl px-4 py-4 transition-transform duration-500 ease-(--ease-out-expo) hover:translate-x-1 md:px-5";

  return (
    <li className="flex items-stretch gap-2 border-b border-border last:border-b-0">
      {m.href ? (
        <a
          href={m.href}
          data-cursor="link"
          target={m.external ? "_blank" : undefined}
          rel={m.external ? "noopener noreferrer" : undefined}
          aria-label={`${m.label}: ${m.value}${m.external ? " (opens in a new tab)" : ""}`}
          className={rowClass}
        >
          {body}
        </a>
      ) : (
        <div className={rowClass}>{body}</div>
      )}
      {trailing}
    </li>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Older browsers / insecure context: select-and-copy fallback.
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex items-center">
      <button
        type="button"
        onClick={onCopy}
        aria-label={copy.copyEmail}
        data-cursor="link"
        className="grid size-11 place-items-center rounded-full hairline bg-surface text-muted transition-[color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-text hover:glow"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "check" : "copy"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid place-items-center"
          >
            {copied ? <Check className="size-4 text-emerald-400" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {copied && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -4, x: "-50%" }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="pointer-events-none absolute -top-9 left-1/2 whitespace-nowrap rounded-full bg-elevated px-3 py-1 font-mono text-xs text-text hairline"
          >
            {copy.copiedShort}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? copy.copied : ""}
      </span>
    </div>
  );
}

/** Large interactive contact rows; email row has a copy-to-clipboard action. */
export function ContactMethods() {
  const methods = buildMethods();
  return (
    <ul aria-label={copy.methodsLabel} className="flex flex-col">
      {methods.map((m) => (
        <Row key={m.key} m={m} trailing={m.key === "email" ? <CopyEmailButton /> : undefined} />
      ))}
    </ul>
  );
}
