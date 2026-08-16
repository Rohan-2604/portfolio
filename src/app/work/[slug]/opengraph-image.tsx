import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function CaseStudyOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#0F1317",
          color: "#E9E8E2",
          padding: "80px",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "3px",
            background: "#D5DFE9",
            marginBottom: "48px",
          }}
        />
        <div
          style={{
            fontSize: 24,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9AA3AD",
          }}
        >
          {`${project ? project.year : site.seo.ogTagline} · Case study`}
        </div>
        <div
          style={{
            marginTop: "20px",
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          {project ? project.title : site.name}
        </div>
        <div
          style={{
            marginTop: "24px",
            fontSize: 30,
            color: "#D5DFE9",
            maxWidth: "900px",
          }}
        >
          {project ? project.oneLiner : site.seo.description}
        </div>
        <div
          style={{
            marginTop: "40px",
            fontSize: 22,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9AA3AD",
          }}
        >
          {site.name}
        </div>
      </div>
    ),
    size,
  );
}
