import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";
import { servicesData } from "@/data/services-data";

/**
 * Per-service social card. Search results and WhatsApp shares get the exact
 * service name instead of one generic site image, which is what people
 * actually click on.
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type ImageProps = {
  params: Promise<{ id: string }>;
};

export async function generateImageMetadata({ params }: ImageProps) {
  const { id } = await params;
  const service = servicesData.find((item) => item.slug === id);

  return [
    {
      id: "card",
      alt: service
        ? `${service.title} by M Design Studio in Patna and Madhubani, Bihar`
        : "M Design Studio service",
      size,
      contentType,
    },
  ];
}

export default async function ServiceOpengraphImage({ params }: ImageProps) {
  const { id } = await params;
  const service = servicesData.find((item) => item.slug === id);

  return new ImageResponse(
    ogCard({
      eyebrow: "Services",
      headline: service?.title ?? "Design Services",
      subhead: "Patna & Madhubani, Bihar | M Design Studio",
    }),
    size,
  );
}
