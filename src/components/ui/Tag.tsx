import clsx from "clsx";

export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "t-mono inline-block rounded-[4px] bg-p-soft px-2 py-1 text-p",
        className,
      )}
    >
      {children}
    </span>
  );
}
