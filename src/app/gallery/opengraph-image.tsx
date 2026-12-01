import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";

export const alt = "Project gallery of M Design Studio architecture and interiors";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function GalleryOpengraphImage() {
  return new ImageResponse(
    ogCard({
      eyebrow: "Gallery",
      headline: "Project Gallery",
      subhead: "Residential, commercial, interior and landscape work",
    }),
    size,
  );
}
