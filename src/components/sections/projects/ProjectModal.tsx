"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { Tag } from "@/components/ui/Tag";
import { FlowDiagram } from "./FlowDiagram";
import { Gallery } from "./Gallery";
import { ProjectCover } from "./ProjectCover";
import { ProjectLinks, hasLinks } from "./ProjectLinks";
import { StatusPill } from "./StatusPill";
import type { ProjectView } from "./types";

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';
const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };

/** Accessible case-study dialog: focus trap, Esc/backdrop close, scroll lock, focus restore. */
export function ProjectModal({ project, onClose }: { project: ProjectView; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const flow = site.projects.flows[project.slug];
  const t = site.projects;
  const titleId = `modal-${project.slug}-title`;

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const html = document.documentElement;
    const prev = { html: html.style.overflow, body: document.body.style.overflow };
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    closeBtn.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const nodes = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.offsetParent !== null || n === document.activeElement);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panel.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panel.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prev.html;
      document.body.style.overflow = prev.body;
      window.__lenis?.start();
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain px-4 py-6 md:px-10 md:py-12"
      data-lenis-prevent
      {...fade}
      transition={{ duration: 0.3 }}
    >
      <div aria-hidden="true" className="fixed inset-0 bg-bg/80 backdrop-blur-md" onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-3xl hairline bg-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
        style={{ boxShadow: `0 0 0 1px color-mix(in oklab, ${project.accent} 25%, transparent), 0 40px 120px -40px color-mix(in oklab, ${project.accent} 45%, transparent)` }}
      >
        <ProjectCover project={project} layoutId={`cover-${project.slug}`} sizes="(min-width: 896px) 896px, 100vw" className="aspect-[16/8]" priority />

        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full glass text-text transition-[transform,box-shadow] duration-300 hover:rotate-90 hover:glow"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <motion.div
          className="space-y-10 p-6 md:p-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={project.status} />
              {project.period && <span className="font-mono text-xs text-muted">{project.period}</span>}
            </div>
            <h2 id={titleId} className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-none tracking-tight">
              {project.name}
            </h2>
            <p className="mt-3 text-lg" style={{ color: project.accent }}>
              {project.tagline}
            </p>
          </header>

          <Block title={t.overview}>
            <p className="text-muted">{project.description}</p>
          </Block>

          {(flow || project.architecture) && (
            <Block title={t.architecture}>
              {flow && <FlowDiagram main={flow.main} side={flow.side} accent={project.accent} label={`${project.name} — ${t.architecture}`} />}
              {project.architecture && (
                <ul className="mt-5 grid gap-2 text-[15px] text-muted md:grid-cols-2">
                  {project.architecture.map((a) => (
                    <li key={a} className="flex gap-3">
                      <span aria-hidden="true" style={{ color: project.accent }}>▹</span>
                      {a}
                    </li>
                  ))}
                </ul>
              )}
            </Block>
          )}

          <Block title={t.highlights}>
            <ul className="space-y-3 text-[15px] text-muted">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true" style={{ color: project.accent }}>▹</span>
                  {h}
                </li>
              ))}
            </ul>
          </Block>

          <Block title={t.stack}>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
          </Block>

          {project.galleryImages.length > 0 && (
            <Block title={t.gallery}>
              <Gallery images={project.galleryImages} name={project.name} label={t.gallery} />
            </Block>
          )}

          {hasLinks(project.links) && (
            <Block title={t.links}>
              <div className="flex flex-wrap gap-3">
                <ProjectLinks links={project.links} name={project.name} />
              </div>
            </Block>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">{title}</h3>
      {children}
    </section>
  );
}
