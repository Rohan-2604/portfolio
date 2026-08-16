import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { contactLinks, home, isResolved, site } from "@/content/site";
import { Spotlight } from "@/components/ui/Spotlight";

export function Contact() {
  const links = contactLinks.filter((link) => isResolved(link.href));

  return (
    <section
      id="contact"
      className="on-ink relative isolate overflow-hidden bg-ink text-bone"
    >
      <div className="field field-ink field-drift" aria-hidden="true" />
      <Spotlight className="pointer-events-auto absolute inset-0 -z-10" />
      <div className="container section-y">
        <div className="md:grid md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-2">
            <Eyebrow as="div" className="flex items-center gap-3 pt-2 text-bone-3">
              <span aria-hidden="true" className="block h-px w-6 bg-flare" />
              {home.contact.eyebrow}
            </Eyebrow>
          </Reveal>

          <div className="mt-4 md:col-span-9 md:col-start-4 md:mt-0">
            <Reveal>
              <h2 className="t-section">{home.contact.heading}</h2>
            </Reveal>

            <Reveal index={1} className="mt-6">
              <p className="measure text-bone-3">{home.contact.body}</p>
            </Reveal>

            <Reveal index={2} className="mt-12">
              <a
                href={`mailto:${site.email}`}
                className="wipe-underline font-display inline-block bg-gradient-to-r from-bone via-bone to-flare bg-clip-text text-[clamp(1.5rem,4vw,2.75rem)] leading-tight font-semibold tracking-[-0.03em] break-all text-transparent"
              >
                {site.email}
              </a>
            </Reveal>

            <Reveal index={3} className="mt-14">
              <ul className="flex flex-wrap items-center">
                {links.map((link) => (
                  <li
                    key={link.label}
                    className="border-t border-rule-ink py-3 pr-6"
                  >
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={
                        link.label.startsWith("RESUME")
                          ? "Download resume as PDF"
                          : undefined
                      }
                      className="t-mono text-accent-soft transition-colors duration-150 hover:text-bone"
                    >
                      {link.label}
                    </a>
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
