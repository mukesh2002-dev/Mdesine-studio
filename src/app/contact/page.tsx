import type { Metadata } from "next";
import ContactClient from "./contact-client";
import JsonLd from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbSchema, buildOpenGraph, business } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us | Architect in Patna & Madhubani",
  description:
    "Book a free architecture or interior consultation. Call +91 85870 08925 or visit our Madhubani office — serving Patna, Darbhanga and all of Bihar.",
  alternates: { canonical: "/contact" },
  openGraph: buildOpenGraph({
    url: "/contact",
    title: "Contact M Design Studio | Architect in Patna & Madhubani",
    description:
      "Talk to an Empaneled Architect about your home, commercial or interior project in Bihar.",
  }),
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        id="contact-page-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": absoluteUrl("/contact#webpage"),
          url: absoluteUrl("/contact"),
          name: "Contact M Design Studio",
          isPartOf: { "@id": "https://mdesinestudio.com/#website" },
          about: { "@id": "https://mdesinestudio.com/#organization" },
          mainEntity: {
            "@type": "Organization",
            "@id": "https://mdesinestudio.com/#organization",
            name: business.name,
            telephone: [...business.phones],
            email: business.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: business.street,
              addressLocality: business.locality,
              addressRegion: business.region,
              postalCode: business.postalCode,
              addressCountry: business.country,
            },
          },
        }}
      />
      <JsonLd
        id="contact-breadcrumb-jsonld"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactClient />
    </>
  );
}
