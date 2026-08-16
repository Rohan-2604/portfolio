"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * A soft glow that follows the pointer across a dark section. Decorative and
 * pointer-only: it never appears on touch, under reduced motion, or for
 * keyboard users, and it carries no information.
 */
export function Spotlight({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 });

  const background = useMotionTemplate`radial-gradient(360px circle at ${sx}px ${sy}px, color-mix(in srgb, var(--flare) 26%, transparent), transparent 72%)`;

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={className}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const box = ref.current?.getBoundingClientRect();
        if (!box) return;
        x.set(event.clientX - box.left);
        y.set(event.clientY - box.top);
      }}
      onPointerLeave={() => {
        x.set(-1000);
        y.set(-1000);
      }}
    >
      <motion.div className="absolute inset-0" style={{ background }} />
    </div>
  );
}
