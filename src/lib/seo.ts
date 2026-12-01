import type { Metadata } from "next";

/**
 * Central SEO configuration and JSON-LD schema builders.
 *
 * Every page imports from here so business data (NAP, geo, areas served)
 * has a single source of truth. Change the business details once and the
 * metadata, sitemap and structured data all stay in sync.
 */

export const SITE_URL = "https://www.mdesignarchitect.in";
export const SITE_NAME = "M Design Studio";

export const business = {
  name: SITE_NAME,
  legalName: "M Design Studio (Ar. Mahesh Kumar Choudhary)",
  founder: "Ar. Mahesh Kumar Choudhary",
  founderTitle: "Principal Architect & Founder",
  email: "ar.mahesh118@gmail.com",
  phones: ["+917011733185", "+918587008925"],
  street: "Lakho Binda Campus, Near Santu Nagar Chowk",
  locality: "Madhubani",
  region: "Bihar",
  postalCode: "847211",
  country: "IN",
  latitude: 26.3534,
  longitude: 86.0722,
  openingHours: { opens: "09:00", closes: "20:00" },
  logo: "/logo.webp",
  ogImage: "/images/m-design-studio-architecture-portfolio-bihar.jpg",
  areasServed: [
    { name: "Patna", sameAs: "https://en.wikipedia.org/wiki/Patna" },
    { name: "Madhubani", sameAs: "https://en.wikipedia.org/wiki/Madhubani,_India" },
    { name: "Darbhanga", sameAs: "https://en.wikipedia.org/wiki/Darbhanga" },
    { name: "Khajauli" },
    { name: "Rajnagar" },
    { name: "Bihar", sameAs: "https://en.wikipedia.org/wiki/Bihar", type: "State" },
  ],
} as const;

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}

export type OpenGraphConfig = NonNullable<Metadata["openGraph"]>;

/**
 * Shared Open Graph base fields so child pages that override `openGraph`
 * keep `siteName`, `locale`, and `type` despite Next.js shallow metadata merging.
 */
export function buildOpenGraph(options: OpenGraphConfig): OpenGraphConfig {
  return {
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    ...options,
  };
}

/** Default Open Graph image descriptor used by the homepage and fallback pages. */
export const defaultOgImage = {
  url: business.ogImage,
  width: 1200,
  height: 630,
  alt: "M Design Studio — Luxury villa architecture and interior design portfolio in Patna and Madhubani, Bihar",
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ArchitecturalService", "ProfessionalService"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: business.legalName,
  alternateName: ["MDesign Studio", "M Design Studio Madhubani", "M Design Studio Patna"],
  url: `${SITE_URL}/`,
  logo: absoluteUrl(business.logo),
  image: absoluteUrl(business.ogImage),
  description:
    "Empaneled Architect of Patna & Madhubani Municipal Corporation. Architectural design, interior design, structural engineering, 3D visualisation, cost estimation, Vastu consulting and map approval services across Bihar.",
  telephone: [...business.phones],
  email: business.email,
  priceRange: "$$",
  currenciesAccepted: "INR",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    addressLocality: business.locality,
    addressRegion: business.region,
    postalCode: business.postalCode,
    addressCountry: business.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.latitude,
    longitude: business.longitude,
  },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${business.latitude},${business.longitude}`,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: business.openingHours.opens,
      closes: business.openingHours.closes,
    },
  ],
  areaServed: business.areasServed.map((area) => ({
    "@type": "type" in area ? area.type : "AdministrativeArea",
    name: area.name,
    ...("sameAs" in area && area.sameAs ? { sameAs: area.sameAs } : {}),
  })),
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: business.founder,
    jobTitle: business.founderTitle,
    description:
      "Empaneled Architect of Patna & Madhubani Municipal Corporation with 15+ years of architectural, structural and interior design experience.",
    worksFor: { "@id": `${SITE_URL}/#organization` },
  },
  knowsAbout: [
    "Architectural Design",
    "Interior Design",
    "Structural Engineering",
    "Vastu Shastra",
    "3D Visualisation",
    "Construction Cost Estimation",
    "Municipal Drawing Approval",
    "Landscape Design",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: "MDesign Studio",
  description:
    "Architecture, interior design and structural engineering studio led by Empaneled Architect Ar. Mahesh Kumar Choudhary in Patna and Madhubani, Bihar.",
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: {
  title: string;
  shortDesc: string;
  slug: string;
  heroImg: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/${service.slug}/#service`,
    name: service.title,
    serviceType: service.title,
    description: service.shortDesc,
    url: absoluteUrl(`/services/${service.slug}`),
    image: absoluteUrl(service.heroImg),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: business.areasServed.map((area) => ({
      "@type": "type" in area ? area.type : "AdministrativeArea",
      name: area.name,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function articleSchema(post: {
  slug: string;
  title: string;
  excerpt: string;
  img: string;
  date: string;
  author: { name: string };
}) {
  const published = new Date(post.date);
  const isoDate = Number.isNaN(published.getTime()) ? undefined : published.toISOString();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${post.slug}/#article`,
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.img)],
    ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
    author: {
      "@type": "Person",
      name: post.author.name,
      url: absoluteUrl("/about"),
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/blog/${post.slug}`) },
    inLanguage: "en-IN",
  };
}
