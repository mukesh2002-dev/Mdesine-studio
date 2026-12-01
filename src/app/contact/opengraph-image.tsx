import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";

export const alt = "Contact M Design Studio, architects in Patna and Madhubani";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ContactOpengraphImage() {
  return new ImageResponse(
    ogCard({
      eyebrow: "Contact",
      headline: "Book a Free Consultation",
      subhead: "Madhubani office | Serving Patna, Darbhanga and all of Bihar",
    }),
    size,
  );
}
