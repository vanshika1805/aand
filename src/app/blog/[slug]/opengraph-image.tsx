import { getAllPosts, getPost } from '@/lib/blog';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network blog post';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOg({
    eyebrow: `Blog · ${post?.category ?? 'Insights'}`,
    title: post?.title ?? 'Blog',
    footer: post ? `${post.readingMinutes} min read` : undefined,
  });
}
