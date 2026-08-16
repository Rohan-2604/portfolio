"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { home } from "@/content/site";
import { SettlementGraph } from "@/components/ui/SettlementGraph";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DUR, EASE, heroDelay } from "@/lib/motion";

const GRAPH_CAPTION = "SettleUp · greedy settlement · O(n log n)";

export function Hero() {
  const reduced = useReducedMotion();
  const { hero } = home;

  const step = (index: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: DUR.slow,
            ease: EASE,
            delay: heroDelay(index),
          },
        };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-bone pt-24 pb-14 lg:pt-20"
    >
      {/* Flat colour shapes, riso-print style, bleeding off the edges */}
      <span
        aria-hidden="true"
        className="blob -top-[18%] -right-[12%] size-[46vw] max-h-[560px] max-w-[560px] bg-tint-sky opacity-90"
      />
      <span
        aria-hidden="true"
        className="blob -bottom-[26%] -left-[14%] size-[38vw] max-h-[460px] max-w-[460px] bg-tint-blush opacity-90"
      />
      <span
        aria-hidden="true"
        className="arc top-[8%] -left-[8%] size-[36vw] max-h-[420px] max-w-[420px] text-accent"
      />
      <span
        aria-hidden="true"
        className="dots absolute top-[22%] right-[6%] -z-10 hidden h-40 w-40 opacity-70 lg:block"
      />

      <div className="container">
        <motion.p
          className="t-mono flex items-center gap-3 text-ink-2"
          {...step(0)}
        >
          <span aria-hidden="true" className="block h-1 w-10 bg-flare" />
          {hero.eyebrow}
        </motion.p>

        {/* Name gets its own full-bleed row: solid, then outlined */}
        <motion.h1 className="t-hero mt-6 pb-2 uppercase" {...step(1)}>
          <span className="block">{hero.nameLines[0]}</span>
          <span className="relative inline-block">
            <span className="t-outline relative z-10 block">
              {hero.nameLines[1]}
            </span>
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-[-0.03em] bottom-[0.06em] z-0 block h-[0.18em] origin-left rounded-[0.04em] bg-amber"
              initial={reduced ? undefined : { scaleX: 0 }}
              animate={reduced ? undefined : { scaleX: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: heroDelay(4) }}
            />
          </span>
        </motion.h1>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.p
              className="max-w-[44ch] text-[1.375rem] leading-[1.45] text-ink-2"
              {...step(2)}
            >
              {hero.tagline}
            </motion.p>

            <motion.div className="mt-9 flex flex-wrap items-center gap-4" {...step(3)}>
              <Link
                href={hero.primaryCta.href}
                className="t-mono offset-frame rounded-full border-[1.5px] border-ink bg-accent px-7 py-3.5 text-bone transition-transform duration-200 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_var(--ink)]"
              >
                {hero.primaryCta.label}
              </Link>
              <a
                href={hero.secondaryCta.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Download resume as PDF"
                className="t-mono offset-frame rounded-full border-[1.5px] border-ink bg-bone px-7 py-3.5 text-ink transition-transform duration-200 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_var(--ink)]"
              >
                {hero.secondaryCta.label}
              </a>
            </motion.div>

            <motion.p
              className="t-mono mt-8 flex items-start gap-2.5 text-ink-2"
              {...step(4)}
            >
              <span
                aria-hidden="true"
                className="relative mt-[0.4em] flex size-1.5 shrink-0"
              >
                <span className="absolute inline-flex h-full w-full rounded-full bg-flare opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-1.5 rounded-full bg-flare-ink" />
              </span>
              {hero.status}
            </motion.p>
          </div>

          <motion.div className="relative lg:col-span-6 lg:col-start-7" {...step(5)}>
            <div
              className={`offset-frame rounded-[20px] border-[1.5px] border-ink bg-card p-6 ${reduced ? "" : "float-slow"}`}
            >
              <SettlementGraph caption={GRAPH_CAPTION} />
            </div>
            <span className="sticker t-mono absolute -top-4 -left-3 z-10 lg:-left-6">
              Signature build
            </span>
          </motion.div>
        </div>

        <div aria-hidden="true" className="mt-12 flex items-center gap-3">
          <span className="t-mono text-ink-2">{hero.scrollCue}</span>
          <span className="relative block h-8 w-[2px] overflow-hidden">
            <span className="scroll-cue-rule absolute inset-0 block bg-flare" />
          </span>
        </div>
      </div>
    </section>
  );
}
