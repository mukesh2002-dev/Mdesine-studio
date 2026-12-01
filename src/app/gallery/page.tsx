import type { Metadata } from "next";
import GalleryClient from "./gallery-client";
import JsonLd from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbSchema, buildOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Project Gallery | Architecture & Interior Work in Bihar",
  description:
    "Browse completed residential, commercial, institutional, landscape and interior projects by M Design Studio across Patna, Madhubani, Darbhanga and Bihar.",
  alternates: { canonical: "/gallery" },
  openGraph: buildOpenGraph({
    url: "/gallery",
    title: "Project Gallery | M Design Studio, Bihar",
    description:
      "Real homes, villas, commercial buildings and interiors designed by our studio.",
  }),
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        id="gallery-page-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/gallery#webpage"),
          url: absoluteUrl("/gallery"),
          name: "M Design Studio Project Gallery",
          isPartOf: { "@id": "https://mdesinestudio.com/#website" },
          about: { "@id": "https://mdesinestudio.com/#organization" },
          inLanguage: "en-IN",
        }}
      />
      <JsonLd
        id="gallery-breadcrumb-jsonld"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <GalleryClient />
    </>
  );
}
