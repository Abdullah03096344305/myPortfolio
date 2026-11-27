import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

const dot: Record<Project["status"], string> = {
  Live: "bg-emerald-400",
  "In Progress": "bg-amber-400",
  Academic: "bg-accent-2",
};

/** Status label with a (pulsing, when active) coloured dot. */
export function StatusPill({ status, className }: { status: Project["status"]; className?: string }) {
  const pulse = status !== "Academic";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full hairline bg-surface/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted",
        className,
      )}
    >
      <span className="relative flex size-1.5" aria-hidden="true">
        {pulse && <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-70", dot[status])} />}
        <span className={cn("relative inline-flex size-1.5 rounded-full", dot[status])} />
      </span>
      {status}
    </span>
  );
}
