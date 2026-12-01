import type { Metadata } from "next";
import HomeClient from "./home-client";
import JsonLd from "@/components/seo/json-ld";
import { homeFaqs } from "@/data/faq-data";
import { absoluteUrl, buildOpenGraph, faqSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "M Design Studio | Empaneled Architect in Patna & Madhubani, Bihar",
  },
  description:
    "Empaneled Architect for Patna & Madhubani Municipal Corporation. Architecture, interiors, structural design, Vastu and map approval across Bihar.",
  alternates: { canonical: "/" },
  openGraph: buildOpenGraph({
    url: "/",
    title: "M Design Studio | Empaneled Architect in Patna & Madhubani, Bihar",
    description:
      "Architectural, interior and structural design by Empaneled Architect Ar. Mahesh Kumar Choudhary — serving Patna, Madhubani, Darbhanga and all of Bihar.",
  }),
};

export default function HomePage() {
  return (
    <>
      <JsonLd id="home-faq-jsonld" data={faqSchema(homeFaqs)} />
      <JsonLd
        id="home-webpage-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absoluteUrl("/#webpage"),
          url: absoluteUrl("/"),
          name: "M Design Studio | Empaneled Architect in Patna & Madhubani, Bihar",
          isPartOf: { "@id": "https://mdesinestudio.com/#website" },
          about: { "@id": "https://mdesinestudio.com/#organization" },
          inLanguage: "en-IN",
        }}
      />
      <HomeClient />
    </>
  );
}
