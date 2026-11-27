"use client";

import Image from "next/image";
import { motion, type PanInfo } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

/** Swipe/drag carousel with dot navigation and arrow-key support. */
export function Gallery({ images, name, label }: { images: string[]; name: string; label: string }) {
  const [index, setIndex] = useState(0);
  const go = (i: number) => setIndex(Math.max(0, Math.min(images.length - 1, i)));

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(index + 1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(index - 1);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${name} — ${label}`}
        onKeyDown={onKey}
        className="overflow-hidden rounded-xl hairline"
        data-cursor="drag"
      >
        <motion.div
          className="flex touch-pan-y"
          drag={images.length > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          animate={{ x: `${-index * 100}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        >
          {images.map((src, i) => (
            <div key={src} className="relative aspect-[16/10] w-full shrink-0" aria-hidden={i !== index || undefined}>
              <Image src={src} alt={`${name} — ${label} ${i + 1}`} fill sizes="(min-width: 896px) 832px, 100vw" className="pointer-events-none object-cover object-top" draggable={false} />
            </div>
          ))}
        </motion.div>
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              aria-label={`${label} ${i + 1} / ${images.length}`}
              aria-current={i === index || undefined}
              className={cn("h-1.5 rounded-full transition-[width,background-color] duration-300", i === index ? "w-6 bg-accent" : "w-1.5 bg-white/25 hover:bg-white/50")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
