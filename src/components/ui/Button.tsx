import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type AnchorProps = BaseProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, keyof BaseProps>;
type NativeButtonProps = BaseProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps>;

export type ButtonProps = AnchorProps | NativeButtonProps;

const variants: Record<Variant, string> = {
  primary: "bg-gradient-signature text-white shadow-[0_8px_30px_-12px_rgba(124,92,255,0.8)] hover:glow",
  outline: "hairline bg-surface/40 text-text hover:border-accent/60 hover:bg-elevated hover:glow",
  ghost: "text-text hover:bg-elevated",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

/** Polymorphic button: renders `<a>` when `href` is given, `<button>` otherwise. Shine sweep + lift on hover. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", icon, className, children, ...rest } = props;
  const classes = cn(
    "btn-shine group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-tight",
    "transition-[transform,box-shadow,background-color,border-color] duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  if (typeof rest.href === "string") {
    const anchorProps = rest as ComponentPropsWithoutRef<"a">;
    return (
      <a data-cursor="link" className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }
  const buttonProps = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button data-cursor="link" type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
