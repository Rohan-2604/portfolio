import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            marginTop: "28px",
            fontSize: 26,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9AA3AD",
          }}
        >
          {site.seo.ogTagline}
        </div>
      </div>
    ),
    size,
  );
}
