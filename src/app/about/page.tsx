import type { Metadata } from "next";
import AboutClient from "./about-client";
import JsonLd from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbSchema, buildOpenGraph, business } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Ar. Mahesh Kumar Choudhary | Empaneled Architect",
  description:
    "Meet Ar. Mahesh Kumar Choudhary, Empaneled Architect of Patna and Madhubani Municipal Corporation, and the studio behind 15+ years of design in Bihar.",
  alternates: { canonical: "/about" },
  openGraph: buildOpenGraph({
    url: "/about",
    title: "About M Design Studio | Empaneled Architect Ar. Mahesh Kumar Choudhary",
    description:
      "Our story, team, credentials and design philosophy — architecture and interiors rooted in Bihar.",
  }),
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        id="about-page-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": absoluteUrl("/about#webpage"),
          url: absoluteUrl("/about"),
          name: "About M Design Studio",
          isPartOf: { "@id": "https://mdesinestudio.com/#website" },
          about: { "@id": "https://mdesinestudio.com/#organization" },
          mainEntity: {
            "@type": "Person",
            "@id": "https://mdesinestudio.com/#founder",
            name: business.founder,
            jobTitle: business.founderTitle,
            email: business.email,
            telephone: business.phones[0],
            worksFor: { "@id": "https://mdesinestudio.com/#organization" },
          },
        }}
      />
      <JsonLd
        id="about-breadcrumb-jsonld"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <AboutClient />
    </>
  );
}
