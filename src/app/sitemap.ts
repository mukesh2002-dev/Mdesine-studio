import type { MetadataRoute } from "next";
import { servicesData } from "@/data/services-data";
import { blogPosts } from "@/data/blog-posts";
import { SITE_URL } from "@/lib/seo";

/**
 * Generated from the same data the pages render, so a new service or blog
 * post can never be forgotten in the sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Date the static marketing pages last changed. Bump this when copy changes
  // so Google gets a truthful lastmod instead of "every request is new".
  const contentUpdated = new Date("2026-12-01");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: contentUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: contentUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/projects`, lastModified: contentUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/gallery`, lastModified: contentUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: contentUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: contentUpdated, changeFrequency: "yearly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: contentUpdated, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified: contentUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: contentUpdated, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: contentUpdated,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const published = new Date(post.date);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: Number.isNaN(published.getTime()) ? contentUpdated : published,
      changeFrequency: "yearly",
      priority: 0.6,
    };
  });

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
