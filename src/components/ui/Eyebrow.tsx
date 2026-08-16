import clsx from "clsx";

export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span" | "div";
}) {
  return <Tag className={clsx("t-mono text-ink-3", className)}>{children}</Tag>;
}
