import { ImageResponse } from "next/og";
import { ogCard } from "@/components/seo/og-card";
import { blogPosts } from "@/data/blog-posts";

/**
 * Per-article social card. Each post gets its own headline on the shared card,
 * so a share previews the article topic rather than a stock brand image.
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type ImageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateImageMetadata({ params }: ImageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  return [
    {
      id: "card",
      alt: post ? `${post.title} | M Design Studio` : "M Design Studio article",
      size,
      contentType,
    },
  ];
}

export default async function BlogOpengraphImage({ params }: ImageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  return new ImageResponse(
    ogCard({
      eyebrow: post?.category ?? "Insights",
      headline: post?.title ?? "Design Insights",
      subhead: "M Design Studio | Patna & Madhubani, Bihar",
    }),
    size,
  );
}
