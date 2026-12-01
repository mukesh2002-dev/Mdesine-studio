import JsonLd from "@/components/seo/json-ld";
import { localBusinessSchema } from "@/lib/seo";

/**
 * Site-wide structured data. Only organization/local-business entity schema
 * lives here so it is emitted once per page.
 *
 * WebSite schema is emitted exclusively on the homepage (src/app/page.tsx)
 * per Google Site Name guidelines, and page-specific schema (WebPage, Service,
 * BlogPosting, FAQPage, BreadcrumbList) is rendered by each route.
 */
export default function StructuredData() {
  return <JsonLd id="organization-jsonld" data={localBusinessSchema} />;
}
