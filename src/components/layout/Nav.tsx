"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import clsx from "clsx";
import { nav, site } from "@/content/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DUR, EASE } from "@/lib/motion";

export function Nav() {
  const ids = useMemo(() => nav.map((item) => item.id), []);
  const active = useActiveSection(ids);
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 h-16 border-b transition-colors duration-150",
        scrolled ? "border-rule" : "border-transparent",
      )}
      style={{
        background: "color-mix(in srgb, var(--bone) 80%, transparent)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <nav
        aria-label="Primary"
        className="container flex h-full items-center justify-between gap-4"
      >
        <Link
          href="/#top"
          className="font-display text-[1.0625rem] font-semibold tracking-[-0.02em] transition-colors duration-150 hover:text-accent"
        >
          {site.shortName}
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative">
                <Link
                  href={`/#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={clsx(
                    "t-mono block py-2 transition-colors duration-200 hover:text-flare-ink",
                    isActive ? "text-ink" : "text-ink-3",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -top-0.5 flex justify-center"
                  >
                    {isActive ? (
                      reduced ? (
                        <span className="block size-[5px] rounded-full bg-accent" />
                      ) : (
                        <motion.span
                          layoutId="nav-node"
                          className="block size-[5px] rounded-full bg-flare"
                          transition={{ duration: DUR.base, ease: EASE }}
                        />
                      )
                    ) : null}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href={site.resume}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Download resume as PDF"
          className="t-mono rounded-full border-[1.5px] border-ink bg-amber px-4 py-2 text-ink shadow-[3px_3px_0_var(--ink)] transition-transform duration-200 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--ink)]"
        >
          Resume ↓
        </a>
      </nav>
    </header>
  );
}
