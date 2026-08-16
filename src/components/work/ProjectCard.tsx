import Link from "next/link";
import type { Project } from "@/content/types";
import { home } from "@/content/site";
import { getProjectArt } from "@/content/art";
import { Media } from "@/components/ui/Media";
import { Tag } from "@/components/ui/Tag";
import { TiltCard } from "@/components/ui/TiltCard";

const pad = (n: number) => String(n).padStart(2, "0");

export function ProjectCard({
  project,
  total,
}: {
  project: Project;
  total: number;
}) {
  const art = getProjectArt(project.slug);

  return (
    <TiltCard className="w-[min(82vw,380px)] shrink-0 snap-start md:w-[460px]">
      <Link
        href={`/work/${project.slug}`}
        data-accent={art.accent}
        className="group lift offset-frame flex h-full flex-col overflow-hidden rounded-[14px] border-[1.5px] border-ink bg-card text-ink hover:border-p"
      >
        <div className="relative overflow-hidden">
          <Media
            slot={art.cover}
            motif={art.motif}
            className="aspect-[16/10] w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          {/* Colour wash that deepens on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-p/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="t-mono absolute top-4 left-4 rounded-full bg-card/90 px-3 py-1.5 text-p shadow-sm backdrop-blur-sm">
            {project.year} · {pad(project.index)} / {pad(total)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-8">
          <h3 className="font-display text-[1.75rem] leading-tight font-bold tracking-[-0.03em] text-ink transition-colors duration-200 group-hover:text-p">
            {project.title}
          </h3>

          <p className="mt-4 text-[1.125rem] leading-snug text-ink">
            {project.oneLiner}
          </p>

          <p className="mt-5 line-clamp-3 text-ink-2">{project.summary}</p>

          <ul className="mt-7 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 5).map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>

          <span className="t-mono mt-auto flex items-center gap-2 pt-8 text-p">
            {home.work.cardCta}
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-[6px]"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
