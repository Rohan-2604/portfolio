"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Section 5.5 — the signature element.
 *
 * Six nodes on a circle. Phase 1 draws 11 edges (the naive settlement),
 * phase 2 drops 6 of them so 5 remain (the greedy settlement), phase 3 idles
 * with a single slow pulse. Reduced motion renders the phase 2 end state.
 */

const VIEW = 320;
const CENTRE = VIEW / 2;
const RADIUS = 118;
const NODE_COUNT = 6;

const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
  const angle = (i / NODE_COUNT) * Math.PI * 2 - Math.PI / 2;
  return {
    id: i,
    x: CENTRE + RADIUS * Math.cos(angle),
    y: CENTRE + RADIUS * Math.sin(angle),
  };
});

/** 11 edges before settlement; the 5 flagged `keep` survive it. */
const edges: { from: number; to: number; keep: boolean }[] = [
  { from: 0, to: 1, keep: true },
  { from: 0, to: 2, keep: false },
  { from: 0, to: 3, keep: true },
  { from: 1, to: 2, keep: false },
  { from: 1, to: 3, keep: false },
  { from: 1, to: 4, keep: true },
  { from: 2, to: 3, keep: false },
  { from: 2, to: 5, keep: true },
  { from: 3, to: 4, keep: false },
  { from: 3, to: 5, keep: false },
  { from: 4, to: 5, keep: true },
];

const KEPT = edges.filter((edge) => edge.keep).length;
const TOTAL = edges.length;

const length = (edge: { from: number; to: number }) =>
  Math.hypot(
    nodes[edge.to].x - nodes[edge.from].x,
    nodes[edge.to].y - nodes[edge.from].y,
  );

const DRAW_MS = 900;
const STAGGER_MS = 40;
const HOLD_MS = 600;
const PULSE_INDEX = 2; // one of the kept edges, chosen once so SSR stays stable

/** The dash animation reads each edge's own length off a custom property. */
type EdgeStyle = React.CSSProperties & { "--edge-length": string };

export function SettlementGraph({ caption }: { caption: string }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<1 | 2>(1);

  useEffect(() => {
    if (reduced) {
      setPhase(2);
      return;
    }
    setPhase(1);
    const drawn = DRAW_MS + STAGGER_MS * TOTAL;
    const timer = window.setTimeout(() => setPhase(2), drawn + HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const settled = phase === 2;
  const keptEdges = edges.filter((edge) => edge.keep);

  return (
    <div className="w-full">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW} ${VIEW}`}
        className="mx-auto block h-auto w-full max-w-[380px]"
      >
        <g>
          {edges.map((edge, i) => {
            const len = length(edge);
            const dropped = settled && !edge.keep;
            const isPulse =
              settled && edge.keep && keptEdges.indexOf(edge) === PULSE_INDEX;

            const style: EdgeStyle | undefined = reduced
              ? undefined
              : {
                  "--edge-length": `${len}px`,
                  animation: [
                    `graph-draw ${DRAW_MS}ms cubic-bezier(0.22,1,0.36,1) ${i * STAGGER_MS}ms both`,
                    isPulse ? "graph-pulse 8s ease-in-out 1s infinite" : "",
                  ]
                    .filter(Boolean)
                    .join(", "),
                  transition:
                    "opacity 500ms cubic-bezier(0.22,1,0.36,1), stroke-width 500ms cubic-bezier(0.22,1,0.36,1)",
                };

            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={nodes[edge.from].x}
                y1={nodes[edge.from].y}
                x2={nodes[edge.to].x}
                y2={nodes[edge.to].y}
                stroke="var(--accent)"
                strokeLinecap="round"
                strokeWidth={settled && edge.keep ? 1.5 : 1}
                strokeDasharray={reduced ? undefined : len}
                strokeDashoffset={reduced ? undefined : 0}
                opacity={dropped ? 0 : settled ? 0.8 : 0.35}
                style={style}
              />
            );
          })}
        </g>

        <g>
          {nodes.map((node) => (
            <circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r={6}
              fill="var(--accent)"
              stroke="var(--ink)"
              strokeWidth={1}
            />
          ))}
        </g>
      </svg>

      <div className="mt-6 flex flex-col items-center gap-1.5 text-center">
        <p className="t-mono text-accent" aria-hidden="true">
          {settled ? KEPT : TOTAL} transfers
        </p>
        <p className="t-mono text-ink-3" aria-hidden="true">
          {caption}
        </p>
      </div>

      <p className="sr-only">
        A diagram of six group members. Before settlement they owe each other
        across {TOTAL} separate transfers. The greedy settlement engine reduces
        that to {KEPT} transfers.
      </p>
    </div>
  );
}
