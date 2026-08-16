import Link from "next/link";
import clsx from "clsx";

/**
 * Hover rule from Section 5.6: 150ms, colour and a 2px translate. Nothing else.
 */
export function ArrowLink({
  href,
  children,
  className,
  external = false,
  ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  const classes = clsx(
    "group inline-flex items-center gap-2 text-accent transition-colors duration-150 hover:text-accent-deep",
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-150 group-hover:translate-x-[4px]"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
