import { getMarkdownSlugs, getMarkdownContent } from './markdown';

// Server-only data layer — the single source of truth for blog data is the
// markdown frontmatter in src/data/blog/*.md.

export interface BlogListItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  date: string;
  formattedDate: string;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** All blog posts, newest first. */
export async function getAllBlogs(): Promise<BlogListItem[]> {
  const slugs = await getMarkdownSlugs('blog');
  const blogs = await Promise.all(
    slugs.map(async (slug) => {
      const content = await getMarkdownContent('blog', slug);
      const meta = content?.meta ?? {};
      const date = meta.date || '';
      return {
        slug,
        title: meta.title || slug,
        description: meta.description || '',
        image: meta.image || '',
        tags: Array.isArray(meta.tags) ? meta.tags : [],
        date,
        formattedDate: meta.formattedDate || (date ? formatDate(date) : ''),
      } satisfies BlogListItem;
    })
  );

  return blogs.sort((a, b) => b.date.localeCompare(a.date));
}

/** Slim serializable shape for navigation UI. Newest first. */
export async function getBlogNavItems(): Promise<Array<{ slug: string; title: string }>> {
  const blogs = await getAllBlogs();
  return blogs.map((b) => ({ slug: b.slug, title: b.title }));
}
