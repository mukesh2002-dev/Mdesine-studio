import type { NextConfig } from "next";

/**
 * Blog URLs moved from /blog/<numeric id> to descriptive slugs.
 * 308 (permanent) so link equity and any existing rankings transfer.
 */
const legacyBlogRedirects = [
  { id: 1, slug: "modern-architecture-trends-future-homes" },
  { id: 2, slug: "minimalist-interior-design-less-is-more" },
  { id: 3, slug: "step-by-step-construction-process-guide" },
  { id: 4, slug: "sustainable-architecture-building-for-tomorrow" },
  { id: 5, slug: "designing-commercial-spaces-inspire-productivity" },
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimised images rarely change; let CDNs and browsers cache them longer.
    minimumCacheTTL: 2678400,
    // No remote images are used. An open `hostname: "**"` pattern would turn
    // /_next/image into an unauthenticated proxy for any HTTPS host.
  },
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return legacyBlogRedirects.map((post) => ({
      source: `/blog/${post.id}`,
      destination: `/blog/${post.slug}`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
