import clsx from "clsx";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Section headers run wide and heavy. The last word of the heading takes the
 * section's accent so the line reads as two parts rather than one grey slab.
 */
export function SectionHeader({
  eyebrow,
  heading,
  aside,
  className,
  accent = "text-flare-ink",
  onInk = false,
}: {
  eyebrow: string;
  heading: string;
  aside?: React.ReactNode;
  className?: string;
  /** Tailwind text colour class for the final word. */
  accent?: string;
  onInk?: boolean;
}) {
  const words = heading.trim().split(" ");
  const lead = words.slice(0, -1).join(" ");
  const last = words[words.length - 1];

  return (
    <div className={clsx(className)}>
      <Reveal from="left">
        <p
          className={clsx(
            "t-mono flex items-center gap-3",
            onInk ? "text-bone-3" : "text-ink-2",
          )}
        >
          <span aria-hidden="true" className="block h-1 w-10 bg-flare" />
          {eyebrow}
        </p>
      </Reveal>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <Reveal from="up">
          <h2 className="t-section max-w-[16ch] uppercase">
            {lead ? `${lead} ` : ""}
            <span className={accent}>{last}</span>
          </h2>
        </Reveal>
        {aside ? (
          <Reveal from="right" className="pb-2">
            {aside}
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
