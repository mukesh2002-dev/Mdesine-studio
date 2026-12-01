import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";

/**
 * Sitewide Open Graph card, generated at build time.
 *
 * Why generated rather than a photo: the previous metadata declared every
 * image as 1200x630 while the actual files were 1024x1024 or larger. Declaring
 * dimensions a file does not have is a factual error social crawlers act on,
 * and photo crops cut the brand name off. A generated card is always exactly
 * 1200x630 and matches the site palette.
 */
export const alt = "M Design Studio | Architecture and Interior Design in Bihar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    ogCard({
      eyebrow: "Ar. Mahesh Kumar Choudhary",
      headline: "Architecture & Interior Design",
      subhead: "Empaneled Architect, Patna & Madhubani Municipal Corporation",
    }),
    size,
  );
}
