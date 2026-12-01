import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailClient from "./service-detail-client";
import JsonLd from "@/components/seo/json-ld";
import { servicesData } from "@/data/services-data";
import { serviceMetaDescriptions } from "@/data/service-seo";
import { breadcrumbSchema, buildOpenGraph, faqSchema, serviceSchema } from "@/lib/seo";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return servicesData.map((service) => ({ id: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = servicesData.find((item) => item.slug === id);

  if (!service) {
    return { title: "Service Not Found" };
  }

  const title = `${service.title} in Patna & Madhubani, Bihar`;
  const description =
    serviceMetaDescriptions[service.slug] ?? service.shortDesc;

  return {
    title,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: buildOpenGraph({
      type: "website",
      url: `/services/${service.slug}`,
      title,
      description,
    }),
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const service = servicesData.find((item) => item.slug === id);

  if (!service) {
    notFound();
  }

  return (
    <>
      <JsonLd id={`service-${service.slug}-jsonld`} data={serviceSchema(service)} />
      <JsonLd
        id={`service-${service.slug}-breadcrumb-jsonld`}
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      {service.faqs.length > 0 && (
        <JsonLd
          id={`service-${service.slug}-faq-jsonld`}
          data={faqSchema(service.faqs)}
        />
      )}
      <ServiceDetailClient />
    </>
  );
}
