import clsx from "clsx";

/**
 * Replaces a flat hairline between sections with a coloured seam: a hairline,
 * a short accent segment, and a run of dots that picks up the graph motif.
 */
export function Divider({
  className,
  align = "left",
}: {
  className?: string;
  align?: "left" | "right";
}) {
  return (
    <div aria-hidden="true" className={clsx("relative h-px w-full bg-rule", className)}>
      <span
        className={clsx(
          "absolute -top-px block h-[2px] w-[clamp(80px,18vw,220px)] rounded-full bg-gradient-to-r from-accent via-teal to-flare",
          align === "left" ? "left-0" : "right-0",
        )}
      />
      <span
        className={clsx(
          "absolute -top-[3px] flex gap-2",
          align === "left"
            ? "left-[calc(clamp(80px,18vw,220px)+14px)]"
            : "right-[calc(clamp(80px,18vw,220px)+14px)]",
        )}
      >
        <span className="block size-[7px] rounded-full bg-accent" />
        <span className="block size-[7px] rounded-full bg-teal opacity-70" />
        <span className="block size-[7px] rounded-full bg-flare opacity-50" />
      </span>
    </div>
  );
}
