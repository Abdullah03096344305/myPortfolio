import type { ElementType } from "react";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  as?: ElementType;
  by?: "words" | "chars";
  className?: string;
  /** Class applied to each piece (e.g. for GSAP targeting). */
  pieceClassName?: string;
  /** Seconds between pieces, exposed as the CSS var `--i` × stagger in `--delay`. */
  stagger?: number;
  id?: string;
}

/** Splits text into masked words/chars; parent carries `aria-label`, pieces are `aria-hidden`. */
export function SplitText({ text, as: Tag = "span", by = "words", className, pieceClassName, stagger = 0.06, id }: SplitTextProps) {
  const words = text.split(" ");
  let i = 0;
  return (
    <Tag id={id} aria-label={text} className={className}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          {by === "words" ? (
            <span className={cn("inline-block", pieceClassName)} style={{ ["--delay" as string]: `${i++ * stagger}s` }}>
              {word}
            </span>
          ) : (
            Array.from(word).map((ch, c) => (
              <span key={c} className={cn("inline-block", pieceClassName)} style={{ ["--delay" as string]: `${i++ * stagger}s` }}>
                {ch}
              </span>
            ))
          )}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
