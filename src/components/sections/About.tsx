import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { home } from "@/content/site";
import { portrait } from "@/content/art";

export function About() {
  const { about } = home;

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-y-[1.5px] border-ink bg-tint-blush"
    >
      <span
        aria-hidden="true"
        className="blob -top-[22%] -right-[10%] size-[34vw] max-h-[400px] max-w-[400px] bg-tint-butter opacity-70"
      />
      <span
        aria-hidden="true"
        className="dots absolute bottom-8 left-6 -z-10 hidden h-32 w-32 opacity-60 lg:block"
      />

      <div className="container section-y">
        <SectionHeader
          eyebrow={about.eyebrow}
          heading={about.heading}
          accent="text-plum"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait leads on desktop — a face-shaped block before the prose */}
          <Reveal from="left" className="lg:col-span-4">
            <div className="offset-frame relative aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-[16px] border-[1.5px] border-ink">
              {portrait.src ? (
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  sizes="(min-width: 1024px) 340px, 70vw"
                  className="h-full w-full object-cover"
                />
              ) : (
                <PortraitPlaceholder />
              )}
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            {about.paragraphs.map((paragraph, i) => (
              <Reveal
                key={i}
                index={i}
                from="right"
                className={i > 0 ? "mt-6" : undefined}
              >
                <p className="measure text-[1.0625rem] text-ink-2 md:text-[1.125rem]">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            {/* Facts as a colour-coded grid, not a single grey card */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {about.facts.map((fact, i) => (
                <Reveal
                  key={fact.label}
                  index={i}
                  from="scale"
                  className={
                    fact.label === "CGPA" ? "sm:col-span-2" : undefined
                  }
                >
                  <div
                    className={`h-full rounded-[12px] border-[1.5px] border-ink p-5 ${FACT_BG[i % FACT_BG.length]}`}
                  >
                    <p className="t-mono text-ink">{fact.label}</p>
                    {fact.label === "CGPA" ? (
                      <p className="font-display mt-2 text-[clamp(2rem,5vw,3rem)] leading-none font-bold tracking-[-0.03em] text-ink">
                        <Counter value={fact.value} />
                      </p>
                    ) : (
                      <p className="mt-2 text-ink">{fact.value}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Fact cards cycle through the tint family so the grid is not one flat block. */
const FACT_BG = [
  "bg-tint-sky",
  "bg-bone",
  "bg-tint-butter",
  "bg-tint-mint",
  "bg-bone",
  "bg-tint-sky",
];

/**
 * Stands in for the portrait until a real photo is added at `portrait.src` in
 * `src/content/art.ts`. A designed monogram, not a grey box — and deliberately
 * abstract, so it never pretends to be a picture of anyone.
 */
function PortraitPlaceholder() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 375"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="portrait-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="52%" stopColor="var(--plum)" />
          <stop offset="100%" stopColor="var(--flare)" />
        </linearGradient>
        <radialGradient id="portrait-glow" cx="0.5" cy="0.42" r="0.55">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="300" height="375" fill="url(#portrait-bg)" />
      <rect width="300" height="375" fill="url(#portrait-glow)" />

      <g opacity="0.5">
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          return { x: 150 + 92 * Math.cos(a), y: 176 + 92 * Math.sin(a) };
        }).map((n, i, all) => (
          <g key={i}>
            {all.slice(i + 1).map((m, j) => (
              <line
                key={j}
                x1={n.x}
                y1={n.y}
                x2={m.x}
                y2={m.y}
                stroke="#ffffff"
                strokeWidth="1"
                opacity="0.32"
              />
            ))}
            <circle cx={n.x} cy={n.y} r="6" fill="#ffffff" opacity="0.85" />
          </g>
        ))}
      </g>

      <text
        x="150"
        y="196"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="86"
        fontWeight="700"
        letterSpacing="-4"
      >
        RM
      </text>
    </svg>
  );
}
