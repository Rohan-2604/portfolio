"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * The vertical rail behind the track record. A static hairline sits underneath;
 * a coloured line draws down it in step with scroll position.
 */
export function TimelineRail({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className="relative">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-[3px] w-px bg-rule"
      />
      {reduced ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-[3px] w-px bg-gradient-to-b from-accent via-teal to-flare"
        />
      ) : (
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute inset-y-0 left-[3px] w-px origin-top bg-gradient-to-b from-accent via-teal to-flare"
        />
      )}
      {children}
    </div>
  );
}

/**
 * A node on the rail. Empty until its entry scrolls in, then it fills and
 * pulses a ring outward once.
 */
export function TimelineNode({ accent }: { accent: "accent" | "flare" }) {
  const reduced = useReducedMotion();
  const fill = accent === "flare" ? "bg-flare" : "bg-accent";
  const ring = accent === "flare" ? "border-flare" : "border-accent";

  if (reduced) {
    return (
      <span
        aria-hidden="true"
        className={`absolute top-2 left-0 -ml-6 block size-[9px] rounded-full ring-4 ring-bone md:-ml-8 ${fill}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="absolute top-2 left-0 -ml-6 block size-[9px] md:-ml-8"
    >
      <motion.span
        className={`absolute inset-0 block rounded-full border-2 ${ring}`}
        initial={{ scale: 1, opacity: 0.9 }}
        whileInView={{ scale: 2.6, opacity: 0 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className={`absolute inset-0 block rounded-full ring-4 ring-bone ${fill}`}
        initial={{ scale: 0.35, opacity: 0.35 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}
