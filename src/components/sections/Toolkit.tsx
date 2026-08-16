import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/site";
import { foundations, toolkit } from "@/content/toolkit";
import type { AccentName } from "@/content/art";

/** One accent per group, cycling through the family. */
const GROUP_ACCENT: AccentName[] = ["blue", "flare", "teal", "plum"];
const GROUP_BG = ["bg-tint-sky", "bg-tint-blush", "bg-tint-mint", "bg-bone"];

export function Toolkit() {
  return (
    <section
      id="toolkit"
      className="relative isolate overflow-hidden border-y-[1.5px] border-ink bg-tint-butter"
    >
      <span
        aria-hidden="true"
        className="arc -top-[12%] -right-[6%] size-[30vw] max-h-[380px] max-w-[380px] text-plum"
      />

      <div className="container section-y">
        <SectionHeader
          eyebrow={home.toolkit.eyebrow}
          heading={home.toolkit.heading}
          accent="text-teal"
        />

        {/* Four colour-blocked panels, each offset-framed */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {toolkit.map((group, i) => (
            <Reveal
              key={group.label}
              index={i}
              from={i % 2 === 0 ? "left" : "right"}
            >
              <div
                data-accent={GROUP_ACCENT[i % GROUP_ACCENT.length]}
                className={`offset-frame-p h-full rounded-[16px] border-[1.5px] border-ink p-6 md:p-7 ${GROUP_BG[i % GROUP_BG.length]}`}
              >
                <h3 className="t-mono flex items-center gap-2.5 text-ink">
                  <span
                    aria-hidden="true"
                    className="block size-3 rotate-45 bg-p"
                  />
                  {group.label}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border-[1.5px] border-ink bg-card px-3.5 py-1.5 text-[0.9375rem] text-ink transition-colors duration-200 hover:bg-p hover:text-bone"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="rounded-[16px] border-[1.5px] border-dashed border-ink p-6 md:p-7">
            <h3 className="t-mono text-flare-ink">{foundations.label}</h3>
            <p className="mt-3 text-ink-2">{foundations.items}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
