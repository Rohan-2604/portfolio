"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Counts a numeric value up once, when it scrolls into view.
 * `value` may carry non-numeric text (a suffix, a symbol); only the leading
 * number animates, and anything unparseable renders as-is.
 */
export function Counter({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : "";
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;

  const [shown, setShown] = useState(() =>
    target === null || reduced ? value : `0${suffix}`,
  );

  useEffect(() => {
    if (target === null) return;
    if (reduced) {
      setShown(value);
      return;
    }
    if (!inView) return;

    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(`${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, target, suffix, decimals, reduced, value]);

  return (
    <span ref={ref} className={className}>
      {target === null ? value : shown}
    </span>
  );
}
