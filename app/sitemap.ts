import { MetadataRoute } from 'next';
import { getMarkdownSlugs } from '@/lib/markdown';
import { SITE_URL } from '@/lib/seo/url';
import { gitDate } from '@/lib/seo/gitdate';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const date = (p: string) => gitDate(p) || undefined;
  const url = (p: string) => `${SITE_URL}${p}`;

  // 1. Static URLs — lastmod from the page source file's git history.
  const statics: [string, number, MetadataRoute.Sitemap[number]['changeFrequency'], string][] = [
    ['/', 1.0, 'weekly', 'app/page.tsx'],
    ['/blogs', 0.8, 'weekly', 'app/blogs/page.tsx'],
    ['/projects', 0.9, 'weekly', 'app/projects/page.tsx'],
    ['/work', 0.7, 'monthly', 'app/work/page.tsx'],
    ['/contact', 0.7, 'yearly', 'app/contact/page.tsx'],
    ['/gear', 0.4, 'monthly', 'app/gear/page.tsx'],
    ['/bookmarks', 0.4, 'monthly', 'app/bookmarks/page.tsx'],
    ['/resume', 0.6, 'monthly', 'app/resume/page.tsx'],
  ];

  const staticUrls = statics.map(([p, priority, changeFrequency, file]) => ({
    url: url(p),
    lastModified: date(file),
    changeFrequency,
    priority,
  }));

  // 2. Blog URLs — lastmod from the markdown file's git history, images included.
  let blogUrls: MetadataRoute.Sitemap = [];
  try {
    const blogSlugs = await getMarkdownSlugs('blog');
    blogUrls = blogSlugs.map((slug) => ({
      url: url(`/blogs/${slug}`),
      lastModified: date(`src/data/blog/${slug}.md`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error('Error fetching blog slugs for sitemap:', error);
  }

  // 3. Project URLs — lastmod from the markdown file's git history.
  let projectUrls: MetadataRoute.Sitemap = [];
  try {
    const projectSlugs = await getMarkdownSlugs('projects');
    projectUrls = projectSlugs.map((slug) => ({
      url: url(`/projects/${slug}`),
      lastModified: date(`src/data/projects/${slug}.md`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));
  } catch (error) {
    console.error('Error fetching project slugs for sitemap:', error);
  }

  return [...staticUrls, ...blogUrls, ...projectUrls];
}
