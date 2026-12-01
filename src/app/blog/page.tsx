import type { Metadata } from "next";
import BlogClient from "./blog-client";
import JsonLd from "@/components/seo/json-ld";
import { blogPosts } from "@/data/blog-posts";
import { absoluteUrl, breadcrumbSchema, buildOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Architecture, Interior & Construction Blog",
  description:
    "Practical guides from M Design Studio on architecture trends, interior design, Vastu planning, sustainable building, construction stages and municipal map approval in Bihar.",
  alternates: { canonical: "/blog" },
  openGraph: buildOpenGraph({
    url: "/blog",
    title: "Architecture & Interior Design Blog | M Design Studio",
    description:
      "Design, construction and Vastu insights for homeowners and builders in Patna, Madhubani, Darbhanga and across Bihar.",
  }),
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        id="blog-itemlist-jsonld"
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": absoluteUrl("/blog#blog"),
          url: absoluteUrl("/blog"),
          name: "M Design Studio Blog",
          description:
            "Architecture, interior design, Vastu and construction guides from M Design Studio, Bihar.",
          isPartOf: { "@id": "https://mdesinestudio.com/#website" },
          publisher: { "@id": "https://mdesinestudio.com/#organization" },
          inLanguage: "en-IN",
          blogPost: blogPosts.map((post) => ({
            "@type": "BlogPosting",
            "@id": absoluteUrl(`/blog/${post.slug}#article`),
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: new Date(post.date).toISOString(),
            author: { "@type": "Person", name: post.author.name },
          })),
        }}
      />
      <JsonLd
        id="blog-breadcrumb-jsonld"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <BlogClient />
    </>
  );
}
