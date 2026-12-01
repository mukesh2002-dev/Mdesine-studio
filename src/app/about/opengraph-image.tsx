import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";

export const alt = "About M Design Studio and Ar. Mahesh Kumar Choudhary";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function AboutOpengraphImage() {
  return new ImageResponse(
    ogCard({
      eyebrow: "About the Studio",
      headline: "15+ Years of Design in Bihar",
      subhead:
        "Ar. Mahesh Kumar Choudhary, Empaneled Architect, Patna & Madhubani",
    }),
    size,
  );
}
