"use client";

/** Scroll to a section id with an 80px navbar offset; uses Lenis when present. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = id === "hero" ? 0 : -80;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset });
  } else {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }
  history.pushState(null, "", `#${id}`);
  // Move focus for keyboard / screen-reader users without scrolling again.
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
