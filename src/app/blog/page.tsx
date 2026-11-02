import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { PostCard } from '@/components/blog/PostCard';
import { BlogList } from '@/components/blog/BlogList';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = pageMetadata({
  title: 'Blog — Development, AI, Marketing & Creator Insights',
  description:
    'Practical guides on websites, apps, AI agents, influencer marketing, social media, UGC and video — from the Arcade Alliance Network team.',
  path: '/blog',
  keywords: ['web development blog India', 'influencer marketing blog', 'AI for business guides', 'digital marketing insights'],
});

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured?.slug);

  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Blog', path: '/blog' }]}
        label="Blog"
        title="Notes from the *studio.*"
        intro="Straight-talking guides on building, growing and amplifying — written by the people who do the work."
      />
      <section className="theme-light pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap">
          <h2 className="sr-only">Latest guides</h2>
          {featured && <PostCard post={featured} featured className="reveal mb-14" />}
          <BlogList posts={rest} />
        </div>
      </section>
      <CtaBand title="Rather we just *do it* for you?" />
      <JsonLd data={webPageJsonLd('CollectionPage', '/blog', 'Arcade Alliance Network blog')} />
    </Page>
  );
}
