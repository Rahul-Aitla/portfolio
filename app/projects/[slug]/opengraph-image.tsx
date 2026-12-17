import { ImageResponse } from 'next/og';
import { getMarkdownContent, getMarkdownSlugs } from '@/lib/markdown';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getMarkdownSlugs('projects').then((slugs) => slugs.map((slug) => ({ slug })));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getMarkdownContent('projects', slug);
  const title = project?.meta.title ?? slug;
  const tech: string[] = project?.meta.technologies ?? [];
  const description: string = project?.meta.description ?? '';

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
          rahul aitla — project
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1, maxWidth: 1050 }}>
            {title}
          </div>
          {description && (
            <div
              style={{
                fontSize: 25,
                color: '#a1a1aa',
                marginTop: 20,
                maxWidth: 980,
                lineHeight: 1.35,
                display: 'flex',
              }}
            >
              {description.length > 140 ? `${description.slice(0, 140).trim()}…` : description}
            </div>
          )}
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
          <div style={{ display: 'flex', color: '#4ade80' }}>{tech.slice(0, 5).join(' · ')}</div>
          <div style={{ display: 'flex' }}>Rahul Aitla</div>
        </div>
      </div>
    ),
    size,
  );
}

export const alt = 'Project by Rahul Aitla';
