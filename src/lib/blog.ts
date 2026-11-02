/**
 * Blog loader: reads Markdown posts from src/content/blog at build time.
 * Front matter is a simple "key: value" block (see docs/05-CONTENT-GUIDE.md).
 * Rendering happens on the server with `marked`, so it adds no browser JavaScript.
 */
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { Marked, type Tokens } from 'marked';

export interface PostMeta {
  slug: string;
  title: string;
  /** Shorter title for search results when `title` is over ~60 characters (front matter `seoTitle`) */
  seoTitle?: string;
  description: string;
  date: string;
  updated: string;
  category: string;
  tags: string[];
  service?: string;
  featured: boolean;
  /** `draft: true` in the front matter hides a post everywhere until it is ready */
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
  toc: { id: string; text: string }[];
}

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog');

function parseFrontMatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1]!.split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    if (key) data[key] = value;
  }
  return { data, body: match[2]! };
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80);
}

function readingMinutes(body: string): number {
  const words = body.replace(/[#>*_`|-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function fileToMeta(file: string): { meta: PostMeta; body: string } {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
  const { data, body } = parseFrontMatter(raw);
  const slug = file.replace(/\.md$/, '');
  return {
    body,
    meta: {
      slug,
      title: data.title ?? slug,
      seoTitle: data.seoTitle || undefined,
      description: data.description ?? '',
      date: data.date ?? '2026-01-01',
      updated: data.updated ?? data.date ?? '2026-01-01',
      category: data.category ?? 'Insights',
      tags: (data.tags ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      service: data.service || undefined,
      featured: data.featured === 'true',
      draft: data.draft === 'true',
      readingMinutes: readingMinutes(body),
    },
  };
}

let cache: PostMeta[] | null = null;

/** All posts, newest first. */
export function getAllPosts(): PostMeta[] {
  if (cache) return cache;
  const files = fs.existsSync(BLOG_DIR) ? fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md')) : [];
  cache = files
    .map((f) => fileToMeta(f).meta)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return cache;
}

export function getPost(slug: string): Post | null {
  const file = `${slug}.md`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(BLOG_DIR, file))) return null;
  const { meta, body } = fileToMeta(file);
  if (meta.draft) return null;

  const toc: Post['toc'] = [];
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const text = this.parser.parseInline(tokens);
        const id = slugifyHeading(text);
        if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, '') });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.includes('arcadealliancenetwork.com');
        const t = title ? ` title="${title}"` : '';
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
    },
  });
  const html = marked.parse(body, { async: false }) as string;
  return { ...meta, html, toc };
}

export function getRelatedPosts(slug: string, category: string, limit = 3): PostMeta[] {
  const all = getAllPosts().filter((p) => p.slug !== slug);
  const same = all.filter((p) => p.category === category);
  return [...same, ...all.filter((p) => p.category !== category)].slice(0, limit);
}

export function postsForService(serviceSlug: string, limit = 2): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.service === serviceSlug)
    .slice(0, limit);
}
