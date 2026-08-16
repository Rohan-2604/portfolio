import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import { architecture } from "@/content/architecture";
import { getNextProject } from "@/content/projects";
import { caseStudy, isResolved } from "@/content/site";
import { getProjectArt } from "@/content/art";
import { Media } from "@/components/ui/Media";
import { Counter } from "@/components/ui/Counter";
import type { Project } from "@/content/types";

function Block({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-20 first:mt-0">
      <Reveal>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)]">{heading}</h2>
      </Reveal>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function CaseStudyBody({ project }: { project: Project }) {
  const next = getNextProject(project.slug);
  const nextArt = getProjectArt(next.slug);
  const art = getProjectArt(project.slug);
  const diagram = architecture[project.slug];
  const links = [
    { label: "REPOSITORY", href: project.repo },
    { label: "LIVE", href: project.live },
  ].filter((link) => isResolved(link.href));

  return (
    <main id="main" data-accent={art.accent}>
      {/* 1. Back link */}
      <div className="sticky top-16 z-30 border-b border-rule bg-bone">
        <div className="container py-3">
          <Link
            href="/#work"
            className="t-mono text-ink-2 transition-colors duration-150 hover:text-flare-ink"
          >
            {caseStudy.backLabel}
          </Link>
        </div>
      </div>

      {/* 2. Hero band */}
      <header className="on-ink relative isolate overflow-hidden bg-ink text-bone">
        <div className="field field-ink" aria-hidden="true" />
        <div className="container py-20 md:py-28">
          <p className="t-mono flex items-center gap-3 text-bone-3">
            <span aria-hidden="true" className="block h-px w-6 bg-flare" />
            {project.year} · {project.role.toUpperCase()}
          </p>

          <h1 className="t-case mt-5">{project.title}</h1>

          <p className="t-sub mt-5 max-w-[42ch] text-p-soft">
            {project.oneLiner}
          </p>

          <div className="mt-12 overflow-hidden rounded-[14px] border border-rule-ink">
            <Media
              slot={art.cover}
              motif={art.motif}
              className="aspect-[16/5] w-full"
              sizes="(min-width: 1180px) 1100px, 100vw"
              variant="wide"
              priority
            />
          </div>

          <dl className="mt-12 grid gap-px border-t border-rule-ink sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-rule-ink py-5 lg:border-b-0">
              <dt className="t-mono text-bone-3">{caseStudy.specLabels.role}</dt>
              <dd className="mt-2">{project.role}</dd>
            </div>
            <div className="border-b border-rule-ink py-5 lg:border-b-0">
              <dt className="t-mono text-bone-3">
                {caseStudy.specLabels.stack}
              </dt>
              <dd className="mt-2">{project.tags.join(", ")}</dd>
            </div>
            <div className="border-b border-rule-ink py-5 lg:border-b-0">
              <dt className="t-mono text-bone-3">
                {caseStudy.specLabels.timeline}
              </dt>
              <dd className="mt-2">{project.timeline}</dd>
            </div>
            <div className="border-b border-rule-ink py-5 lg:border-b-0">
              <dt className="t-mono text-bone-3">
                {caseStudy.specLabels.links}
              </dt>
              <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {links.length > 0 ? (
                  links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href as string}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="t-mono text-p-soft transition-colors duration-150 hover:text-bone"
                    >
                      {link.label}
                    </a>
                  ))
                ) : (
                  <span className="text-bone-3">—</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <article className="container section-y">
        <div className="md:grid md:grid-cols-12 md:gap-10">
          <div className="md:col-span-9 md:col-start-3">
            {/* 3. Overview */}
            <Block heading={caseStudy.headings.overview}>
              <Reveal>
                <p className="measure text-ink-2">{project.overview}</p>
              </Reveal>
            </Block>

            {/* 4. The problem */}
            <Block heading={caseStudy.headings.problem}>
              <Reveal>
                <p className="measure text-ink-2">{project.problem.intro}</p>
              </Reveal>
              <ul className="mt-8">
                {project.problem.constraints.map((constraint, i) => (
                  <Reveal
                    as="li"
                    key={constraint}
                    index={i}
                    className="measure border-t border-rule py-3 text-ink-2"
                  >
                    {constraint}
                  </Reveal>
                ))}
              </ul>
            </Block>

            {/* 5. Approach */}
            <Block heading={caseStudy.headings.approach}>
              {project.approach.map((block, i) => (
                <Reveal key={block.heading} index={i} className={i > 0 ? "mt-10" : undefined}>
                  <h3 className="t-mono text-p">{block.heading}</h3>
                  <p className="measure mt-3 text-ink-2">{block.body}</p>
                </Reveal>
              ))}
            </Block>

            {/* 6. Architecture */}
            {diagram ? (
              <Block heading={caseStudy.headings.architecture}>
                <Reveal>
                  <ArchitectureDiagram diagram={diagram} />
                </Reveal>
              </Block>
            ) : null}

            {/* 7. What I built */}
            <Block heading={caseStudy.headings.built}>
              <ul>
                {project.built.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item}
                    index={i}
                    className="measure border-t border-rule py-3 text-ink-2"
                  >
                    {item}
                  </Reveal>
                ))}
              </ul>
            </Block>

            {/* 8. Result */}
            <Block heading={caseStudy.headings.result}>
              <Reveal>
                <p className="measure text-ink-2">{project.result}</p>
              </Reveal>
              {project.stats.length > 0 ? (
                <div className="mt-10 grid gap-6 sm:grid-cols-2">
                  {project.stats.map((stat, i) => (
                    <Reveal
                      key={stat.label}
                      index={i}
                      className="rounded-[8px] border border-rule bg-card p-6"
                    >
                      <p className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] text-p">
                        <Counter value={stat.value} />
                      </p>
                      <p className="t-mono mt-3 text-ink-3">{stat.label}</p>
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </Block>

            {/* 9. Stack */}
            <Block heading={caseStudy.headings.stack}>
              <div className="grid gap-8 sm:grid-cols-2">
                {project.stack.map((group, i) => (
                  <Reveal key={group.group} index={i}>
                    <h3 className="t-mono text-ink-3">{group.group}</h3>
                    <ul className="mt-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="border-t border-rule py-2.5 text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </Block>
          </div>
        </div>
      </article>

      {/* 10. Next project */}
      <div className="hairline" data-accent={nextArt.accent}>
        <div className="container py-12">
          <Link
            href={`/work/${next.slug}`}
            className="group lift flex flex-col gap-6 overflow-hidden rounded-[14px] border border-rule bg-card p-6 hover:border-p sm:flex-row sm:items-center sm:gap-8 sm:p-7"
          >
            <Media
              slot={nextArt.cover}
              motif={nextArt.motif}
              className="aspect-[16/10] w-full shrink-0 rounded-[10px] sm:w-[220px]"
              sizes="220px"
            />
            <span className="flex flex-1 flex-col gap-3">
              <span className="t-mono text-p">{caseStudy.headings.next}</span>
              <span className="font-display flex items-center gap-3 text-[clamp(1.5rem,4vw,2.25rem)] leading-none font-semibold tracking-[-0.03em] transition-colors duration-200 group-hover:text-p">
                {next.title}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-[6px]"
                >
                  →
                </span>
              </span>
              <span className="text-ink-2">{next.oneLiner}</span>
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
