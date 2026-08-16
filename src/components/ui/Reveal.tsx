"use client";

import * as motion from "motion/react-client";
import clsx from "clsx";
import {
  DUR,
  EASE,
  STAGGER,
  STAGGER_CAP,
  VIEWPORT,
  revealOffset,
  type RevealFrom,
} from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Scroll reveal. Fades and moves in from `from`, fired once.
 * `index` staggers siblings by 70ms. Under reduced motion the content renders
 * in its final state, unanimated.
 */
export function Reveal({
  children,
  className,
  index = 0,
  from = "up",
  as = "div",
  duration = DUR.slow,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  from?: RevealFrom;
  as?: "div" | "li" | "span";
  duration?: number;
}) {
  const reduced = useReducedMotion();
  const Tag =
    as === "li" ? motion.li : as === "span" ? motion.span : motion.div;

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  const offset = revealOffset(from);

  return (
    <Tag
      className={clsx(className)}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={VIEWPORT}
      transition={{
        duration,
        ease: EASE,
        delay: Math.min(index, STAGGER_CAP - 1) * STAGGER,
      }}
    >
      {children}
    </Tag>
  );
}
