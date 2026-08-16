import clsx from "clsx";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/site";
import { certifications, timeline } from "@/content/timeline";
import type { TimelineEntry } from "@/content/types";
import { TimelineNode, TimelineRail } from "@/components/ui/TimelineRail";

/** Entry cards cycle tints so the column is not one repeated block. */
const ENTRY_BG = ["bg-card", "bg-tint-mint", "bg-card", "bg-tint-sky"];
const CERT_BG = ["bg-tint-sky", "bg-tint-blush", "bg-tint-butter"];

function Entry({ entry, index }: { entry: TimelineEntry; index: number }) {
  const isPatent = entry.kind === "patent";
  // Tertiary ink does not clear AA on every tint, so meta text sits at --ink-2.
  const meta = "text-ink-2";

  return (
    <Reveal
      as="li"
      index={index}
      from="left"
      className={clsx("relative", index > 0 && "mt-12")}
    >
      {/* Sits on the rule: left-0 is the list's content edge, the negative
          margin walks it back across the padding onto the 1px line. */}
      <TimelineNode accent={isPatent ? "flare" : "accent"} />

      <div
        className={clsx(
          "rounded-[14px] border-[1.5px] border-ink px-5 py-5 md:px-6",
          isPatent
            ? "bg-gradient-to-br from-tint-sky via-tint-blush to-tint-butter shadow-[6px_6px_0_var(--flare)]"
            : ENTRY_BG[index % ENTRY_BG.length],
        )}
      >
        <div className="md:flex md:gap-8">
          <p className={clsx("t-mono shrink-0 pt-1.5 md:w-[120px]", meta)}>
            {entry.date}
          </p>

          <div className="mt-2 md:mt-0">
            {isPatent ? (
              <p className="t-mono sticker mb-3 -rotate-2">
                {home.track.patentChip}
              </p>
            ) : null}

            <h3 className="font-display text-[1.375rem] leading-snug font-bold tracking-[-0.02em]">
              {entry.title}
            </h3>

            {entry.org ? <p className="mt-1 text-ink-2">{entry.org}</p> : null}

            <ul className="mt-3">
              {entry.detail.map((line) => (
                <li key={line} className="measure mt-1.5 text-ink-2 first:mt-0">
                  {line}
                </li>
              ))}
            </ul>

            {entry.tags ? (
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {entry.tags.map((tag) => (
                  <li key={tag} className={clsx("t-mono", meta)}>
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Timeline() {
  return (
    <section id="track" className="relative isolate overflow-hidden bg-bone">
      <span
        aria-hidden="true"
        className="blob -bottom-[18%] -left-[12%] size-[36vw] max-h-[440px] max-w-[440px] bg-tint-mint opacity-70"
      />
      <div className="container section-y">
        <SectionHeader
          eyebrow={home.track.eyebrow}
          heading={home.track.heading}
          accent="text-accent"
        />

        <div className="mt-16 md:grid md:grid-cols-12 md:gap-10">
          <div className="md:col-span-11 md:col-start-2">
            <TimelineRail>
              <ol className="pl-6 md:pl-8">
                {timeline.map((entry, i) => (
                  <Entry
                    key={`${entry.date}-${entry.title}`}
                    entry={entry}
                    index={i}
                  />
                ))}
              </ol>
            </TimelineRail>

            <Reveal className="mt-16">
              <h3 className="t-mono text-flare-ink">
                {home.track.certificationsLabel}
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {certifications.map((certification, i) => (
                  <li
                    key={certification}
                    className={`rounded-[12px] border-[1.5px] border-ink px-4 py-3 text-ink ${CERT_BG[i % CERT_BG.length]}`}
                  >
                    {certification}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
