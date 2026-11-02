import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getService } from '@/content/services';
import { getAllPosts, getPost, getRelatedPosts } from '@/lib/blog';
import { articleJsonLd, pageMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { SplitWords } from '@/components/motion/SplitWords';
import { PostCard } from '@/components/blog/PostCard';
import { CtaBand } from '@/components/sections/CtaBand';

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
    modifiedTime: post.updated,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const service = post.service ? getService(post.service) : undefined;
  const related = getRelatedPosts(post.slug, post.category);

  return (
    <Page>
      <div className="read-progress fixed inset-x-0 top-0 z-[70] h-[3px] bg-accent" aria-hidden="true" />

      <section className="theme-light relative isolate overflow-clip">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <div className="wrap pb-14 pt-10 md:pb-20 md:pt-14">
          <Breadcrumbs
            items={[
              { name: 'Blog', path: '/blog' },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />
          <p className="t-label fade-now mt-10 text-accent-text">{post.category}</p>
          <h1 className="t-h1 mt-6 max-w-5xl">
            <SplitWords text={post.title} now />
          </h1>
          <p className="t-lead fade-now mt-7 max-w-3xl text-fg-2" style={{ ['--d' as string]: '300ms' }}>
            {post.description}
          </p>
          <p className="fade-now mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-3" style={{ ['--d' as string]: '400ms' }}>
            <span>By the Arcade Alliance team</span>
            <time dateTime={post.date}>Published {formatDate(post.date)}</time>
            {post.updated !== post.date && <time dateTime={post.updated}>Updated {formatDate(post.updated)}</time>}
            <span>{post.readingMinutes} min read</span>
          </p>
        </div>
      </section>

      <section className="theme-white section-y border-t border-line">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <article className="prose-aan max-w-3xl" dangerouslySetInnerHTML={{ __html: post.html }} />
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            {post.toc.length > 2 && (
              <nav aria-label="On this page" className="hidden lg:block">
                <p className="t-label text-fg-3">On this page</p>
                <ol className="mt-4 space-y-2.5 border-l border-line pl-4 text-sm">
                  {post.toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-fg-2 hover:text-fg">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {service && (
              <div className="card p-6">
                <p className="t-label text-fg-3">Need help with this?</p>
                <p className="mt-3 text-lg font-semibold leading-snug">{service.tagline}</p>
                <div className="mt-5 flex flex-col gap-2">
                  <Button href={`/services/${service.slug}`} size="sm" variant="secondary">
                    {service.name}
                  </Button>
                  <Button href={`/order-service?service=${service.slug}`} size="sm">
                    Start a project
                  </Button>
                </div>
              </div>
            )}
            {post.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="theme-sand section-y">
          <div className="wrap">
            <div className="flex items-end justify-between gap-6">
              <h2 className="t-h2">Keep reading</h2>
              <Link href="/blog" className="link-underline shrink-0 font-semibold">
                All posts →
              </Link>
            </div>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title={service ? `Let’s talk *${service.name}.*` : undefined}
        primaryHref={service ? `/order-service?service=${service.slug}` : '/order-service'}
      />
      <JsonLd data={articleJsonLd(post)} />
    </Page>
  );
}
