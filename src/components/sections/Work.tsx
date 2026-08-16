"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/content/projects";
import { home } from "@/content/site";

/**
 * Section 6.4 — native overflow-x with snap, drag-to-scroll on pointer devices,
 * arrow key support, and a 2px accent progress bar. No wheel interception,
 * no pinned scroll section.
 */
export function Work() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ active: boolean; startX: number; startLeft: number }>({
    active: false,
    startX: 0,
    startLeft: 0,
  });
  const [dragging, setDragging] = useState(false);

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setProgress(max <= 0 ? 1 : rail.scrollLeft / max);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = rail.clientWidth * 0.8;
    rail.scrollBy({
      left: event.key === "ArrowRight" ? step : -step,
      behavior: "smooth",
    });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rail = railRef.current;
    if (!rail) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startLeft: rail.scrollLeft,
    };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail || !drag.current.active) return;
    const delta = event.clientX - drag.current.startX;
    if (Math.abs(delta) > 4) rail.setPointerCapture?.(event.pointerId);
    rail.scrollLeft = drag.current.startLeft - delta;
  };

  const endDrag = () => {
    drag.current.active = false;
    setDragging(false);
  };

  return (
    <section
      id="work"
      className="on-ink relative isolate overflow-hidden bg-ink text-bone"
    >
      {/* Colour bleeding in from the edges so the dark band is not flat */}
      <span
        aria-hidden="true"
        className="blob -top-[20%] -left-[10%] size-[42vw] max-h-[520px] max-w-[520px] bg-accent opacity-30 blur-[90px]"
      />
      <span
        aria-hidden="true"
        className="blob -right-[12%] -bottom-[24%] size-[38vw] max-h-[460px] max-w-[460px] bg-flare opacity-25 blur-[90px]"
      />

      <div className="section-y">
        <div className="container">
          <SectionHeader
            eyebrow={home.work.eyebrow}
            heading={home.work.heading}
            accent="text-amber"
            onInk
            aside={
              <p
                className="t-mono flex items-center gap-2 rounded-full border-[1.5px] border-bone-3 px-4 py-2 text-bone-3"
                aria-hidden="true"
              >
                {home.work.aside}
              </p>
            }
          />
        </div>

        <div className="mt-14">
          <div
            ref={railRef}
            role="group"
            aria-label="Selected work, horizontally scrollable"
            tabIndex={0}
            onScroll={measure}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            className={`no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:px-10 xl:px-16 ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                total={projects.length}
              />
            ))}

            <div className="offset-frame flex w-[min(82vw,380px)] shrink-0 snap-start flex-col justify-center rounded-[14px] border-[1.5px] border-ink bg-amber p-8 text-ink shadow-[6px_6px_0_var(--flare)] md:w-[460px] md:p-10">
              <span
                aria-hidden="true"
                className="mb-6 block h-1.5 w-14 rounded-full bg-ink"
              />
              <p className="t-sub font-display font-bold">
                {home.work.closing.body}
              </p>
              <Link
                href={home.work.closing.cta.href}
                className="t-mono group mt-8 inline-flex items-center gap-2 self-start rounded-full border-[1.5px] border-ink bg-ink px-5 py-2.5 text-bone transition-colors duration-200 hover:bg-flare hover:text-ink"
              >
                {home.work.closing.cta.label}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-[6px]"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="container mt-6">
            <div
              aria-hidden="true"
              className="h-1 w-full overflow-hidden rounded-full bg-rule-ink"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber to-flare"
                style={{
                  width: "22%",
                  transform: `translateX(${progress * (100 / 0.22 - 100)}%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
