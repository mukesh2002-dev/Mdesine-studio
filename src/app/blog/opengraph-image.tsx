import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";

export const alt = "Architecture and interior design articles by M Design Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function BlogOpengraphImage() {
  return new ImageResponse(
    ogCard({
      eyebrow: "Insights",
      headline: "Architecture & Interior Design Blog",
      subhead: "Practical guides on building, Vastu, approvals and interiors",
    }),
    size,
  );
}
