import clsx from "clsx";

/**
 * A full-bleed band of repeating text that slides sideways, separating two
 * sections. One cycle takes 38s and it pauses on hover.
 *
 * Decorative by default: the same words are already on the page, so the band is
 * `aria-hidden` unless `label` gives it a screen-reader equivalent.
 */
export function Ticker({
  items,
  className,
  reverse = false,
  label,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  label?: string;
}) {
  return (
    <div
      className={clsx("ticker", reverse && "ticker-reverse", className)}
      aria-hidden={label ? undefined : "true"}
      role={label ? "marquee" : undefined}
      aria-label={label}
    >
      <div className="ticker-track py-3.5">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <span key={`${copy}-${item}-${i}`} className="flex items-center">
                <span className="font-display px-6 text-[clamp(1.1rem,2.4vw,1.9rem)] font-semibold tracking-[-0.02em] whitespace-nowrap">
                  {item}
                </span>
                <span className="block size-2 shrink-0 rotate-45 bg-current" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
