import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";

export const alt = "Completed projects by M Design Studio in Bihar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectsOpengraphImage() {
  return new ImageResponse(
    ogCard({
      eyebrow: "Projects",
      headline: "Completed Architecture Projects",
      subhead: "Residential villas, commercial and institutional buildings",
    }),
    size,
  );
}
