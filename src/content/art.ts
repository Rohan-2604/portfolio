/**
 * Visual identity and image slots.
 *
 * Every `src` below is a real slot. Drop a file into `public/images/` and set
 * the path here and it renders through `next/image` at the stated dimensions.
 * While `src` is null the slot falls back to generated `CoverArt`, so nothing
 * is ever a broken image or a grey box.
 */

export type AccentName = "blue" | "teal" | "plum" | "flare";

/** Shape language for the generated cover art, one per project. */
export type Motif = "settle" | "drift" | "threshold";

export interface ImageSlot {
  /** Path under /public, e.g. "/images/settleup-cover.png". Null = generated art. */
  src: string | null;
  /** Required whenever src is set. Describe what the image shows. */
  alt: string;
  width: number;
  height: number;
}

export interface ProjectArt {
  accent: AccentName;
  motif: Motif;
  cover: ImageSlot;
}

export const projectArt: Record<string, ProjectArt> = {
  settleup: {
    accent: "blue",
    motif: "settle",
    cover: {
      src: null,
      alt: "SettleUp group balances and settlement view",
      width: 920,
      height: 560,
    },
  },
  driftguard: {
    accent: "teal",
    motif: "drift",
    cover: {
      src: null,
      alt: "DriftGuard portfolio drift dashboard",
      width: 920,
      height: 560,
    },
  },
  "attrition-predictor": {
    accent: "plum",
    motif: "threshold",
    cover: {
      src: null,
      alt: "Employee attrition predictor Streamlit interface",
      width: 920,
      height: 560,
    },
  },
};

/** Portrait slot in the About section. */
export const portrait: ImageSlot = {
  src: null,
  alt: "Rohan Manikhandan",
  width: 720,
  height: 900,
};

export const getProjectArt = (slug: string): ProjectArt =>
  projectArt[slug] ?? {
    accent: "blue",
    motif: "settle",
    cover: { src: null, alt: "", width: 920, height: 560 },
  };
