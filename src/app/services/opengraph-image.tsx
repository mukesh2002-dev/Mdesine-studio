import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";

export const alt = "Design services by M Design Studio in Patna and Madhubani";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ServicesOpengraphImage() {
  return new ImageResponse(
    ogCard({
      eyebrow: "Services",
      headline: "Design & Construction Services",
      subhead:
        "Architecture, interiors, structure, Vastu, 3D, approvals and turnkey",
    }),
    size,
  );
}
