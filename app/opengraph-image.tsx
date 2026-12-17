import { ImageResponse } from 'next/og';

export const alt = 'Rahul Aitla — Full Stack & AI Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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
            rahulaitla.vercel.app
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              fontFamily: 'monospace',
              color: '#4ade80',
              border: '1px solid #3f3f46',
              borderRadius: 999,
              padding: '8px 20px',
            }}
          >
            open to work
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Rahul Aitla
          </div>
          <div style={{ fontSize: 36, color: '#4ade80', marginTop: 16, fontWeight: 600 }}>
            Full Stack &amp; AI Engineer
          </div>
          <div style={{ fontSize: 26, color: '#a1a1aa', marginTop: 18, maxWidth: 900 }}>
            Voice AI agents · real-time systems · automation products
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
          <div style={{ display: 'flex' }}>Python · Next.js · FastAPI · LiveKit · Deepgram · PostgreSQL</div>
          <div style={{ display: 'flex' }}>Mumbai, IN</div>
        </div>
      </div>
    ),
    size,
  );
}
