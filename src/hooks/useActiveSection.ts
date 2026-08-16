"use client";

import { useEffect, useState } from "react";

/**
 * Marks the section closest to the top of the viewport as active.
 *
 * Thresholds are tuned so the last section can go active at the bottom of the
 * page: when the document is scrolled to the end, the final id wins outright.
 */
export function useActiveSection(ids: string[]): string {
  // Empty until a section actually intersects, so the hero and the case study
  // pages show no active marker at all.
  const [active, setActive] = useState("");

  useEffect(() => {
    if (ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    // No tracked sections on this page (a case study, say) — nothing goes active.
    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const pick = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) {
        setActive(ids[ids.length - 1]);
        return;
      }

      let best = "";
      let bestRatio = 0;
      for (const id of ids) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          best = id;
        }
      }
      if (best) setActive(best);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        pick();
      },
      {
        rootMargin: "-64px 0px -35% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", pick, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pick);
    };
  }, [ids]);

  return active;
}
