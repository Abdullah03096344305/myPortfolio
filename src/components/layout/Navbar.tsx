"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Download } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { profile } from "@/data/profile";
import { navLinks, sectionIds, site, type SectionId } from "@/data/site";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const MENU_ID = "mobile-menu";

/** Floating glass navbar with scroll-spy, hide-on-scroll and a full-screen mobile menu. */
export function Navbar() {
  const [active, setActive] = useState<SectionId>("hero");
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Hide on scroll down / show on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setCompact(y > 40);
    if (open) return;
    if (y < 120) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  // Scroll-spy
  useEffect(() => {
    const els = sectionIds.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => e !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Never cover a focused element
  useEffect(() => {
    const onFocus = () => setHidden(false);
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Mobile menu: scroll lock, Esc, focus trap
  useEffect(() => {
    if (!open) return;
    const lenis = window.__lenis;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const nodes = [toggleRef.current, ...menuRef.current.querySelectorAll<HTMLElement>("a, button")].filter(
        (n): n is HTMLElement => n !== null,
      );
      const firstEl = nodes[0];
      const lastEl = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open, close]);

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    // let the menu start closing before scrolling
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center md:top-4"
        animate={{ y: hidden && !open ? "-120%" : "0%" }}
        transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label={site.nav.label}
          className={cn(
            "glass flex w-full items-center justify-between gap-6 px-5 transition-[padding] duration-500 md:w-auto md:rounded-full md:px-3",
            compact ? "py-2.5 md:py-1.5" : "py-4 md:py-2.5",
            open && "border-transparent bg-transparent backdrop-blur-none",
          )}
        >
          <a
            href="#hero"
            onClick={go("hero")}
            aria-label={site.nav.home}
            className="text-gradient rounded-full px-3 font-display text-lg font-bold tracking-tight"
          >
            {site.monogram}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <li key={id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    />
                  )}
                  <a
                    href={`#${id}`}
                    onClick={go(id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative block rounded-full px-3.5 py-2 text-sm transition-[color,letter-spacing] duration-300 hover:tracking-wide",
                      isActive ? "text-text" : "text-muted hover:text-text",
                    )}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className="bg-gradient-signature absolute inset-x-3.5 bottom-1 h-px origin-center scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <MagneticWrap className="hidden md:inline-block">
              <a
                href={profile.resumeUrl}
                download
                data-cursor="link"
                className="btn-shine bg-gradient-signature relative inline-flex h-9 items-center gap-2 overflow-hidden rounded-full px-4 text-sm font-medium text-white transition-shadow hover:glow"
              >
                {site.nav.resume}
                <Download className="size-3.5" aria-hidden="true" />
              </a>
            </MagneticWrap>

            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? site.nav.closeMenu : site.nav.openMenu}
              aria-expanded={open}
              aria-controls={MENU_ID}
              onClick={() => setOpen((o) => !o)}
              className="relative z-10 grid size-10 place-items-center rounded-full hairline md:hidden"
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-0.5 w-5 rounded bg-text"
                  animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 w-5 rounded bg-text"
                  animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id={MENU_ID}
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={site.nav.label}
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg/95 px-6 pb-10 pt-28 backdrop-blur-xl md:hidden"
            initial={{ clipPath: reduced ? "circle(150% at calc(100% - 44px) 36px)" : "circle(0% at calc(100% - 44px) 36px)", opacity: reduced ? 0 : 1 }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 36px)", opacity: 1 }}
            exit={{ clipPath: reduced ? "circle(150% at calc(100% - 44px) 36px)" : "circle(0% at calc(100% - 44px) 36px)", opacity: reduced ? 0 : 1 }}
            transition={{ duration: reduced ? 0.15 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: reduced ? 0 : 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduced ? 0 : 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={`#${id}`}
                    onClick={go(id)}
                    aria-current={active === id ? "location" : undefined}
                    className="flex items-baseline gap-4 py-1 font-display text-5xl font-semibold tracking-tight text-text"
                  >
                    <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-4">
              <a
                href={profile.resumeUrl}
                download
                className="bg-gradient-signature inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-white"
              >
                {site.nav.resume}
                <Download className="size-4" aria-hidden="true" />
              </a>
              <ul className="flex gap-2">
                {profile.socials
                  .filter((s) => s.key !== "phone")
                  .map((s) => (
                    <li key={s.key}>
                      <a
                        href={s.href}
                        aria-label={s.label}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="grid size-11 place-items-center rounded-full hairline text-muted hover:text-text"
                      >
                        <SocialIcon name={s.key} />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
