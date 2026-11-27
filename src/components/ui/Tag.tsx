import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Mono pill label; border shifts to accent on hover. */
export function Tag({ children, icon, className }: { children: ReactNode; icon?: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full hairline bg-surface/60 px-3 py-1 font-mono text-xs text-muted",
        "transition-[border-color,color,transform] duration-300 hover:-translate-y-px hover:border-accent/60 hover:text-text",
        className,
      )}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
}
