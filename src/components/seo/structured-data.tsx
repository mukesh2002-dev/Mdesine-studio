import JsonLd from "@/components/seo/json-ld";
import { localBusinessSchema, websiteSchema } from "@/lib/seo";

/**
 * Site-wide structured data. Only entity-level schema lives here so it is
 * emitted once for the whole site.
 *
 * Page-specific schema (Service, BlogPosting, FAQPage, BreadcrumbList) is
 * rendered by the page that owns that content — never from the root layout,
 * because schema describing a single article on every URL is inaccurate.
 */
export default function StructuredData() {
  return (
    <>
      <JsonLd id="organization-jsonld" data={localBusinessSchema} />
      <JsonLd id="website-jsonld" data={websiteSchema} />
    </>
  );
}
