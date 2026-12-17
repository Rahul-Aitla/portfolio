import { ImageResponse } from 'next/og';
import { getMarkdownContent, getMarkdownSlugs } from '@/lib/markdown';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getMarkdownSlugs('blog').then((slugs) => slugs.map((slug) => ({ slug })));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getMarkdownContent('blog', slug);
  const title = post?.meta.title ?? slug;
  const tags: string[] = post?.meta.tags ?? [];
  const date = post?.meta.date ?? '';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(135deg, #09090b 0%, #18181b 70%, #1c2b23 100%)',
          color: '#fafafa',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 22,
            fontFamily: 'monospace',
            color: '#a1a1aa',
            letterSpacing: 1,
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 5, background: '#4ade80' }} />
          rahul aitla — blog · {date}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1, maxWidth: 1050 }}>
            {title}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 21,
            fontFamily: 'monospace',
            color: '#71717a',
          }}
        >
          <div style={{ display: 'flex', color: '#4ade80' }}>
            {tags.slice(0, 4).join(' · ')}
          </div>
          <div style={{ display: 'flex' }}>Rahul Aitla</div>
        </div>
      </div>
    ),
    size,
  );
}

export const alt = 'Blog post by Rahul Aitla';
