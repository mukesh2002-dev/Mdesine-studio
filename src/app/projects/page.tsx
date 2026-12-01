import type { Metadata } from "next";
import ProjectsClient from "./projects-client";
import JsonLd from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbSchema, buildOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Completed Architecture & Interior Projects in Bihar",
  description:
    "Featured residential villas, commercial complexes and institutional buildings designed and delivered by M Design Studio in Patna and across Bihar.",
  alternates: { canonical: "/projects" },
  openGraph: buildOpenGraph({
    url: "/projects",
    title: "Completed Architecture Projects in Bihar | M Design Studio",
    description:
      "Residential, commercial and institutional projects designed by Empaneled Architect Ar. Mahesh Kumar Choudhary.",
  }),
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        id="projects-page-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/projects#webpage"),
          url: absoluteUrl("/projects"),
          name: "Completed Projects by M Design Studio",
          isPartOf: { "@id": "https://mdesinestudio.com/#website" },
          about: { "@id": "https://mdesinestudio.com/#organization" },
          inLanguage: "en-IN",
        }}
      />
      <JsonLd
        id="projects-breadcrumb-jsonld"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <ProjectsClient />
    </>
  );
}
