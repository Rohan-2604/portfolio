import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { notFound } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main" className="container flex min-h-[70svh] flex-col justify-center py-24">
      <Eyebrow>{notFound.eyebrow}</Eyebrow>
      <h1 className="t-section mt-5">{notFound.heading}</h1>
      <p className="measure mt-6 text-ink-2">{notFound.body}</p>
      <ArrowLink href={notFound.cta.href} className="t-mono mt-10 self-start">
        {notFound.cta.label}
      </ArrowLink>
    </main>
  );
}
