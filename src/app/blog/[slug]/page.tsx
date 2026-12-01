import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDetailClient from "./blog-detail-client";
import JsonLd from "@/components/seo/json-ld";
import { blogPosts } from "@/data/blog-posts";
import { articleSchema, breadcrumbSchema, buildOpenGraph } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: post.tags,
    authors: [{ name: post.author.name }],
    openGraph: buildOpenGraph({
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author.name],
      tags: post.tags,
    }),
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd id={`article-${post.slug}-jsonld`} data={articleSchema(post)} />
      <JsonLd
        id={`article-${post.slug}-breadcrumb-jsonld`}
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <BlogDetailClient />
    </>
  );
}
