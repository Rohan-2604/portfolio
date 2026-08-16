import type { ArchitectureDiagram as Diagram } from "@/content/architecture";

const WIDTH = 760;
const BOX_H = 56;
const ROW_GAP = 44;
const PAD_X = 8;

/**
 * Boxes and hairline arrows in the same tokens as the rest of the page.
 * No image files, no diagram libraries.
 */
export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const rows = diagram.rows;
  const height = rows.length * BOX_H + (rows.length - 1) * ROW_GAP;

  return (
    <figure className="m-0">
      <div className="overflow-x-auto rounded-[8px] border border-rule bg-card p-4 md:p-6">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${WIDTH} ${height}`}
          className="block h-auto w-full min-w-[520px]"
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="9"
              markerHeight="9"
              orient="auto-start-reverse"
            >
              <path
                d="M 0.5 1 L 7 4 L 0.5 7"
                fill="none"
                stroke="var(--ink-3)"
                strokeWidth="1.2"
              />
            </marker>
          </defs>

          {rows.map((row, rowIndex) => {
            const y = rowIndex * (BOX_H + ROW_GAP);
            const cellW = (WIDTH - PAD_X * (row.length - 1)) / row.length;

            return (
              <g key={rowIndex}>
                {rowIndex > 0 ? (
                  <line
                    x1={WIDTH / 2}
                    y1={y - ROW_GAP + 4}
                    x2={WIDTH / 2}
                    y2={y - 6}
                    stroke="var(--ink-3)"
                    strokeWidth="1"
                    markerEnd="url(#arch-arrow)"
                  />
                ) : null}

                {row.map((label, cellIndex) => {
                  const x = cellIndex * (cellW + PAD_X);
                  return (
                    <g key={label}>
                      <rect
                        x={x}
                        y={y}
                        width={cellW}
                        height={BOX_H}
                        rx={8}
                        fill="var(--bone)"
                        stroke="var(--rule)"
                        strokeWidth="1"
                      />
                      <text
                        x={x + cellW / 2}
                        y={y + BOX_H / 2}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="var(--ink)"
                        fontSize="13"
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="mt-4">
        <span className="sr-only">{diagram.alt}</span>
        {diagram.note ? (
          <span className="t-mono block text-ink-3">{diagram.note}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
