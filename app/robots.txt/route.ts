import { SITE_URL } from '@/lib/seo/url';
import { isIndexable } from '@/lib/indexing';

// Search + AI/LLM crawlers explicitly welcomed in production.
const BOTS = [
  'Googlebot',
  'Googlebot-Image',
  'Googlebot-Video',
  'Google-Extended',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'DuckDuckBot',
  'DuckAssistBot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'Amazonbot',
  'MistralAI-User',
  'cohere-ai',
  'YouBot',
  'CCBot',
  'DiffBot',
  'Bytespider',
  'facebookexternalhit',
  'LinkedInBot',
  'Twitterbot',
];

export function GET() {
  const lines: string[] = [
    `# ${SITE_URL} — Rahul Aitla, Full Stack & AI Engineer`,
    ...(isIndexable
      ? [
          'User-agent: *',
          'Allow: /',
          'Disallow: /api/',
          '',
          ...BOTS.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
        ]
      : ['User-agent: *', 'Disallow: /', '']),
  ];
  lines.push(
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `# LLM guide: ${SITE_URL}/llms.txt`,
    `# Full content: ${SITE_URL}/llms-full.txt`,
    `# RSS feed: ${SITE_URL}/feed.xml`,
    '',
  );
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
