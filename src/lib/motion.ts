import type { Variants } from "motion/react";

/** One easing curve, three durations. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = { fast: 0.2, base: 0.4, slow: 0.6 } as const;

export const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};

/** Stagger across siblings. */
export const STAGGER = 0.07;
export const STAGGER_CAP = 8;

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
};

/** Shared viewport config for scroll reveals. */
export const VIEWPORT = { once: true, margin: "-10% 0px" } as const;

/** Delay for the hero load sequence, 80ms apart. */
export const heroDelay = (step: number) => step * 0.08;

/**
 * Reveal directions. `up` is the default rise; the others let a section move
 * with its own layout so a two-column block does not enter as one flat slab.
 */
export type RevealFrom = "up" | "down" | "left" | "right" | "scale";

const OFFSET = 22;

export function revealOffset(from: RevealFrom) {
  switch (from) {
    case "down":
      return { y: -OFFSET, x: 0, scale: 1 };
    case "left":
      return { y: 0, x: -OFFSET, scale: 1 };
    case "right":
      return { y: 0, x: OFFSET, scale: 1 };
    case "scale":
      return { y: 10, x: 0, scale: 0.965 };
    default:
      return { y: OFFSET, x: 0, scale: 1 };
  }
}

/** A softer spring for elements that should feel physical rather than timed. */
export const SPRING = {
  type: "spring" as const,
  stiffness: 220,
  damping: 30,
  mass: 0.9,
};
