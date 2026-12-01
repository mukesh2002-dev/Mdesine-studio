import type { Metadata } from "next";
import ServicesClient from "./services-client";
import JsonLd from "@/components/seo/json-ld";
import { servicesData } from "@/data/services-data";
import { SITE_URL, absoluteUrl, breadcrumbSchema, buildOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Architectural & Interior Design Services in Bihar",
  description:
    "Architectural, interior, structural, Vastu, 3D visualisation, estimation, site supervision, map approval, turnkey and landscape design in Bihar.",
  alternates: { canonical: "/services" },
  openGraph: buildOpenGraph({
    url: "/services",
    title: "Design Services in Patna & Madhubani | M Design Studio",
    description:
      "Architectural, interior, structural, Vastu, 3D visualisation, estimation, site management, map approval, turnkey and landscape design services across Bihar.",
  }),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        id="services-itemlist-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/services#webpage"),
          url: absoluteUrl("/services"),
          name: "Architectural, Interior & Structural Design Services in Bihar",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: servicesData.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: service.title,
              url: absoluteUrl(`/services/${service.slug}`),
            })),
          },
        }}
      />
      <JsonLd
        id="services-breadcrumb-jsonld"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <ServicesClient />
    </>
  );
}
