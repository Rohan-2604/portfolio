import type { Motif } from "@/content/art";

/**
 * Generated cover artwork: an abstract app window per project, drawn in that
 * project's accent. Inline SVG — no asset, no network cost, nothing to license.
 *
 * It reads as product imagery at a glance without pretending to be a real
 * screenshot of anything. Replace it by setting `src` on the slot in
 * `content/art.ts`.
 *
 * Decorative: the surrounding figure carries the meaning.
 */

type Variant = "card" | "wide";

interface Frame {
  vw: number;
  vh: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

const FRAME: Record<Variant, Frame> = {
  card: { vw: 460, vh: 290, x: 34, y: 30, w: 392, h: 232 },
  wide: { vw: 1160, vh: 380, x: 300, y: 38, w: 560, h: 304 },
};

export function CoverArt({
  motif,
  variant = "card",
  className,
}: {
  motif: Motif;
  variant?: Variant;
  className?: string;
}) {
  const f = FRAME[variant];
  const uid = `${motif}-${variant}`;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${f.vw} ${f.vh}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--p-soft)" />
          <stop offset="55%" stopColor="var(--card)" />
          <stop offset="100%" stopColor="var(--flare-soft)" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="var(--p)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--p)" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`clip-${uid}`}>
          <rect x={f.x} y={f.y} width={f.w} height={f.h} rx="10" />
        </clipPath>
      </defs>

      <rect width={f.vw} height={f.vh} fill={`url(#bg-${uid})`} />

      {/* Depth behind the window */}
      <circle
        cx={f.x + f.w * 0.2}
        cy={f.y + f.h * 0.15}
        r={f.h * 0.75}
        fill={`url(#glow-${uid})`}
      />

      {variant === "wide" ? <WideDecor f={f} /> : null}

      {/* Window */}
      <g>
        <rect
          x={f.x}
          y={f.y}
          width={f.w}
          height={f.h}
          rx="10"
          fill="var(--card)"
          stroke="var(--p)"
          strokeOpacity="0.28"
        />
        <g clipPath={`url(#clip-${uid})`}>
          {/* Title bar */}
          <rect
            x={f.x}
            y={f.y}
            width={f.w}
            height="26"
            fill="var(--p)"
            fillOpacity="0.1"
          />
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={f.x + 16 + i * 13}
              cy={f.y + 13}
              r="3.6"
              fill="var(--p)"
              opacity={0.3 + i * 0.16}
            />
          ))}
          <rect
            x={f.x + 66}
            y={f.y + 8}
            width={f.w * 0.42}
            height="10"
            rx="5"
            fill="var(--p)"
            opacity="0.14"
          />

          {/* Sidebar */}
          <rect
            x={f.x}
            y={f.y + 26}
            width="62"
            height={f.h - 26}
            fill="var(--p)"
            fillOpacity="0.07"
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={f.x + 12}
              y={f.y + 44 + i * 22}
              width={i === 1 ? 38 : 30}
              height="7"
              rx="3.5"
              fill="var(--p)"
              opacity={i === 1 ? 0.75 : 0.24}
            />
          ))}

          {/* Body */}
          <g transform={`translate(${f.x + 62}, ${f.y + 26})`}>
            {motif === "settle" ? <Settle w={f.w - 62} h={f.h - 26} /> : null}
            {motif === "drift" ? <Drift w={f.w - 62} h={f.h - 26} /> : null}
            {motif === "threshold" ? (
              <Threshold w={f.w - 62} h={f.h - 26} />
            ) : null}
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Floating fragments either side of the window in the wide hero band. */
function WideDecor({ f }: { f: Frame }) {
  return (
    <g opacity="0.5">
      {[
        { x: 90, y: 70, w: 150, h: 84 },
        { x: 140, y: 190, w: 120, h: 96 },
        { x: 900, y: 100, w: 140, h: 90 },
        { x: 860, y: 226, w: 170, h: 74 },
      ].map((r) => (
        <g key={`${r.x}-${r.y}`}>
          <rect
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            rx="8"
            fill="var(--card)"
            stroke="var(--p)"
            strokeOpacity="0.22"
          />
          <rect
            x={r.x + 12}
            y={r.y + 14}
            width={r.w * 0.5}
            height="6"
            rx="3"
            fill="var(--p)"
            opacity="0.4"
          />
          <rect
            x={r.x + 12}
            y={r.y + 28}
            width={r.w * 0.74}
            height="6"
            rx="3"
            fill="var(--p)"
            opacity="0.18"
          />
          <rect
            x={r.x + 12}
            y={r.y + 42}
            width={r.w * 0.36}
            height="6"
            rx="3"
            fill="var(--flare)"
            opacity="0.5"
          />
        </g>
      ))}
      <circle cx={f.x - 40} cy={f.y + 300} r="7" fill="var(--flare)" />
      <circle cx={f.x + f.w + 60} cy={f.y + 30} r="9" fill="var(--p)" />
    </g>
  );
}

/** Member balances resolving into a short transfer chain. */
function Settle({ w, h }: { w: number; h: number }) {
  const rows = [0.86, 0.54, 0.68, 0.3];
  const pad = 20;
  const bw = w - pad * 2;

  return (
    <g>
      <rect x={pad} y={18} width="72" height="8" rx="4" fill="var(--p)" opacity="0.7" />
      {rows.map((v, i) => (
        <g key={i} transform={`translate(${pad}, ${40 + i * 26})`}>
          <rect width={bw} height="12" rx="6" fill="var(--p)" opacity="0.1" />
          <rect
            width={bw * v}
            height="12"
            rx="6"
            fill={i === rows.length - 1 ? "var(--flare)" : "var(--p)"}
            opacity={i === rows.length - 1 ? 0.9 : 0.72}
          />
        </g>
      ))}

      {/* Settlement chain */}
      <g transform={`translate(${pad}, ${h - 58})`}>
        <rect width="86" height="8" rx="4" fill="var(--p)" opacity="0.5" />
        <g transform="translate(0, 26)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              {i < 3 ? (
                <line
                  x1={12 + i * (bw / 3.4)}
                  y1="0"
                  x2={(i + 1) * (bw / 3.4)}
                  y2="0"
                  stroke="var(--p)"
                  strokeWidth="2"
                  opacity="0.55"
                />
              ) : null}
              <circle
                cx={i * (bw / 3.4)}
                cy="0"
                r="7"
                fill={i % 2 ? "var(--flare)" : "var(--p)"}
              />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

/** Target band with the holding line drifting out of it. */
function Drift({ w, h }: { w: number; h: number }) {
  const pad = 20;
  const cw = w - pad * 2;
  const top = 44;
  const ch = h - top - 62;

  return (
    <g>
      <rect x={pad} y={18} width="64" height="8" rx="4" fill="var(--p)" opacity="0.7" />

      <g transform={`translate(${pad}, ${top})`}>
        <rect
          y={ch * 0.42}
          width={cw}
          height={ch * 0.22}
          rx="5"
          fill="var(--p)"
          opacity="0.13"
        />
        <line
          x1="0"
          y1={ch * 0.53}
          x2={cw}
          y2={ch * 0.53}
          stroke="var(--p)"
          strokeWidth="1"
          strokeDasharray="4 5"
          opacity="0.55"
        />
        <path
          d={`M0 ${ch * 0.6} C ${cw * 0.16} ${ch * 0.56}, ${cw * 0.24} ${ch * 0.68}, ${cw * 0.38} ${ch * 0.44} S ${cw * 0.62} ${ch * 0.12}, ${cw * 0.76} ${ch * 0.26} S ${cw * 0.9} ${ch * 0.02}, ${cw} ${-ch * 0.04}`}
          fill="none"
          stroke="var(--flare)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx={cw * 0.38} cy={ch * 0.44} r="5" fill="var(--flare)" />
        <circle cx={cw * 0.76} cy={ch * 0.26} r="5" fill="var(--flare)" />
      </g>

      {/* Allocation bars */}
      <g transform={`translate(${pad}, ${h - 44})`}>
        {[0.9, 0.62, 0.45, 0.3, 0.7].map((v, i) => (
          <rect
            key={i}
            x={i * (cw / 5.4)}
            y={-24 * v}
            width={cw / 8}
            height={24 * v}
            rx="3"
            fill="var(--p)"
            opacity={0.35 + i * 0.1}
          />
        ))}
      </g>
    </g>
  );
}

/** Sparse minority class either side of a moved decision threshold. */
function Threshold({ w, h }: { w: number; h: number }) {
  const pad = 20;
  const cw = w - pad * 2;
  const top = 42;
  const ch = h - top - 50;
  const line = cw * 0.62;

  const many = [
    [0.06, 0.72],
    [0.14, 0.46],
    [0.1, 0.88],
    [0.22, 0.62],
    [0.19, 0.3],
    [0.3, 0.8],
    [0.34, 0.5],
    [0.42, 0.68],
    [0.46, 0.26],
    [0.53, 0.6],
    [0.57, 0.86],
  ];
  const rare = [
    [0.7, 0.3],
    [0.79, 0.52],
    [0.88, 0.2],
    [0.94, 0.44],
  ];

  return (
    <g>
      <rect x={pad} y={16} width="78" height="8" rx="4" fill="var(--p)" opacity="0.7" />

      <g transform={`translate(${pad}, ${top})`}>
        {many.map(([x, y]) => (
          <circle
            key={`m${x}`}
            cx={x * cw}
            cy={y * ch}
            r="4.5"
            fill="var(--p)"
            opacity="0.3"
          />
        ))}
        <line
          x1={line}
          y1="0"
          x2={line}
          y2={ch}
          stroke="var(--flare)"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <circle cx={line} cy={ch * 0.5} r="6" fill="var(--flare)" />
        {rare.map(([x, y]) => (
          <circle key={`r${x}`} cx={x * cw} cy={y * ch} r="6.5" fill="var(--p)" />
        ))}
      </g>

      {/* Metric row */}
      <g transform={`translate(${pad}, ${h - 32})`}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * (cw / 3)}, 0)`}>
            <rect width="34" height="7" rx="3.5" fill="var(--p)" opacity="0.25" />
            <rect
              y="13"
              width="52"
              height="11"
              rx="4"
              fill={i === 1 ? "var(--flare)" : "var(--p)"}
              opacity={i === 1 ? 0.85 : 0.55}
            />
          </g>
        ))}
      </g>
    </g>
  );
}
