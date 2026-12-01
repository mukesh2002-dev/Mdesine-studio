import type { Metadata } from "next";
import HomeClient from "./home-client";
import JsonLd from "@/components/seo/json-ld";
import { homeFaqs } from "@/data/faq-data";
import {
  SITE_URL,
  absoluteUrl,
  buildOpenGraph,
  business,
  defaultOgImage,
  faqSchema,
  websiteSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "M Design Studio | Architecture & Interior Design in Patna & Madhubani, Bihar",
  },
  description:
    "M Design Studio led by Empaneled Architect Ar. Mahesh Kumar Choudhary — architecture, interior design, structural engineering, Vastu & map approval in Bihar.",
  alternates: { canonical: "/" },
  openGraph: buildOpenGraph({
    url: "/",
    title: "M Design Studio | Architecture & Interior Design in Patna & Madhubani, Bihar",
    description:
      "M Design Studio — Architectural, interior and structural design by Empaneled Architect Ar. Mahesh Kumar Choudhary serving Patna, Madhubani, Darbhanga and Bihar.",
    images: [defaultOgImage],
  }),
};

export default function HomePage() {
  return (
    <>
      <JsonLd id="website-jsonld" data={websiteSchema} />
      <JsonLd id="home-faq-jsonld" data={faqSchema(homeFaqs)} />
      <JsonLd
        id="home-webpage-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absoluteUrl("/#webpage"),
          url: absoluteUrl("/"),
          name: "M Design Studio | Architecture & Interior Design in Patna & Madhubani, Bihar",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            "@id": absoluteUrl("/#primaryimage"),
            url: absoluteUrl(business.ogImage),
            contentUrl: absoluteUrl(business.ogImage),
            width: 1200,
            height: 630,
            caption: defaultOgImage.alt,
          },
          inLanguage: "en-IN",
        }}
      />
      <HomeClient />
    </>
  );
}
