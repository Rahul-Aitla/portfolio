import { getAllBlogs } from '@/lib/blogs';
import { site } from '@/config/site';
import { SITE_URL } from '@/lib/seo/url';

const escape = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export async function GET() {
  const blogs = await getAllBlogs();

  const items = blogs
    .map((b) => {
      const url = `${SITE_URL}/blogs/${b.slug}`;
      const date = b.date ? new Date(b.date).toUTCString() : '';
      return `    <item>
      <title>${escape(b.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      ${date ? `<pubDate>${date}</pubDate>` : ''}
      <description>${escape(b.description)}</description>
      ${b.tags.map((t) => `<category>${escape(t)}</category>`).join('\n      ')}
      <author>${site.email} (${site.name})</author>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${site.name} — Blog</title>
    <link>${SITE_URL}/blogs</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escape(site.description)}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
