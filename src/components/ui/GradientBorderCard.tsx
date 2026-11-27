import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card with a rotating conic-gradient border (CSS `@property --angle`). */
export function GradientBorderCard({ children, className, innerClassName }: { children: ReactNode; className?: string; innerClassName?: string }) {
  return (
    <div className={cn("gradient-border", className)}>
      <div className={cn("relative h-full rounded-[calc(1.25rem-1px)] bg-surface p-6 md:p-8", innerClassName)}>{children}</div>
    </div>
  );
}
