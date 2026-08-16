import Link from "next/link";
import { home } from "@/content/site";

export function Footer() {
  return (
    <footer className="hairline">
      <div className="container flex flex-col items-start gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-mono text-ink-3">{home.footer.left}</p>
        <Link
          href="/#top"
          className="t-mono text-ink-3 transition-colors duration-150 hover:text-accent"
        >
          {home.footer.center}
        </Link>
        <p className="t-mono text-ink-3">{home.footer.right}</p>
      </div>
    </footer>
  );
}
