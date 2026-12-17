/**
 * lib/seo/schema.ts — JSON-LD graph builders.
 * One <script type="application/ld+json"> per page → a single @graph.
 * Stable @ids:
 *   #website      = https://rahulaitla.vercel.app/#website
 *   #rahul-aitla  = https://rahulaitla.vercel.app/#rahul-aitla
 *   page          = <url>#webpage
 *
 * Every fact comes from src/config/site.ts — never hard-code identity data here.
 */
import { site } from '@/config/site';
import { abs, SITE_URL } from './url';

export const IDS = {
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#rahul-aitla`,
} as const;

const AVATAR = abs('/avatar.png');

const ref = (id: string) => ({ '@id': id });

export function graph(...nodes: unknown[]): { '@context': string; '@graph': unknown[] } {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean),
  };
}

// ── site-wide nodes ───────────────────────────────────────────────────────────

export function websiteNode(): object {
  return {
    '@type': 'WebSite',
    '@id': IDS.website,
    name: site.name,
    alternateName: `${site.name} — ${site.jobTitle}`,
    url: SITE_URL + '/',
    inLanguage: 'en',
    publisher: ref(IDS.person),
  };
}

export function personNode(): object {
  return {
    '@type': 'Person',
    '@id': IDS.person,
    name: site.name,
    givenName: site.firstName,
    familyName: 'Aitla',
    jobTitle: site.jobTitle,
    description: site.description,
    url: SITE_URL + '/',
    image: AVATAR,
    email: `mailto:${site.email}`,
    nationality: { '@type': 'Country', name: site.location.country },
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.countryCode,
    },
    homeLocation: {
      '@type': 'City',
      name: site.location.city,
      containedInPlace: { '@type': 'Country', name: site.location.country },
    },
    knowsAbout: site.skills,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: site.education.institution,
      url: site.education.institutionUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kharghar, Navi Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
    },
    award: site.awards,
    memberOf: {
      '@type': 'Organization',
      name: site.codingClub,
    },
    sameAs: [site.profiles.github, site.profiles.linkedin, site.profiles.x],
  };
}

/**
 * Person stub for page-level graphs — the full node is emitted site-wide in
 * the layout, so pages only need enough to keep the entity reference meaningful.
 */
export function personStub(): object {
  return {
    '@type': 'Person',
    '@id': IDS.person,
    name: site.name,
    url: SITE_URL + '/',
    image: AVATAR,
    jobTitle: site.jobTitle,
  };
}

// ── page nodes ────────────────────────────────────────────────────────────────

export function webpageNode(opts: {
  url: string;
  name: string;
  description?: string;
  type?: string;
  extra?: object;
}): object {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: 'en',
    isPartOf: ref(IDS.website),
    about: ref(IDS.person),
    ...(opts.extra ?? {}),
  };
}

/** ProfilePage — Google's dedicated type for personal/profile sites. Homepage only. */
export function profilePageNode(opts: {
  url: string;
  name: string;
  description?: string;
  dateModified?: string;
}): object {
  return {
    '@type': 'ProfilePage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: 'en',
    isPartOf: ref(IDS.website),
    mainEntity: ref(IDS.person),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

export function breadcrumbNode(
  url: string,
  items: { name: string; url?: string }[],
): object {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.url ? { item: it.url } : {}),
    })),
  };
}

export function collectionNode(opts: {
  url: string;
  name: string;
  description?: string;
  items?: { name: string; url: string }[];
}): object {
  const list = opts.items?.length
    ? {
        '@type': 'ItemList',
        itemListElement: opts.items.map((i, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: i.name,
          url: i.url,
        })),
      }
    : undefined;
  return {
    '@type': 'CollectionPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: 'en',
    isPartOf: ref(IDS.website),
    about: ref(IDS.person),
    ...(list ? { mainEntity: list } : {}),
  };
}

// ── content nodes ─────────────────────────────────────────────────────────────

export function blogPostingNode(opts: {
  url: string;
  headline: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
  keywords?: string[];
  wordCount?: number;
  citations?: { name: string; url: string }[];
}): object {
  return {
    '@type': 'BlogPosting',
    '@id': `${opts.url}#article`,
    headline: opts.headline,
    description: opts.description,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(', ') } : {}),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    dateModified: opts.dateModified ?? opts.datePublished,
    mainEntityOfPage: ref(`${opts.url}#webpage`),
    author: ref(IDS.person),
    publisher: ref(IDS.person),
    inLanguage: 'en',
    isPartOf: ref(`${SITE_URL}/blogs#webpage`),
    ...(opts.citations?.length
      ? {
          citation: opts.citations.map((c) => ({
            '@type': 'CreativeWork',
            name: c.name,
            url: c.url,
          })),
        }
      : {}),
  };
}

export function softwareProjectNode(opts: {
  url: string;
  name: string;
  description: string;
  image?: string;
  technologies?: string[];
  github?: string;
  live?: string;
  dateCreated?: string;
}): object {
  const languages = (opts.technologies ?? []).filter((t) =>
    /^(python|typescript|javascript|java|c\+\+|c#|go|rust|ruby|php|swift|kotlin|html|css|sql|dart)$/i.test(
      t.trim(),
    ),
  );
  return {
    '@type': 'SoftwareSourceCode',
    '@id': `${opts.url}#software`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.github ? { codeRepository: opts.github } : {}),
    ...(languages.length
      ? { programmingLanguage: languages.length === 1 ? languages[0] : languages }
      : {}),
    ...(opts.technologies?.length ? { keywords: opts.technologies.join(', ') } : {}),
    ...(opts.live ? { sameAs: opts.live } : {}),
    author: ref(IDS.person),
    creator: ref(IDS.person),
    inLanguage: 'en',
    isPartOf: ref(`${opts.url}#webpage`),
  };
}

export function faqNode(url: string, qa: { q: string; a: string }[]): object {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: qa.map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: { '@type': 'Answer', text: x.a },
    })),
  };
}

// ── helpers ───────────────────────────────────────────────────────────────────

/** Q&A pairs from a markdown body: `## …?` heading → following text. */
export function extractFaqs(body: string): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  const parts = body.split(/^## /m).slice(1);
  for (const p of parts) {
    const nl = p.indexOf('\n');
    const head = p.slice(0, nl).replace(/\*\*/g, '').trim();
    if (!head.endsWith('?')) continue;
    const text = p
      .slice(nl + 1)
      .split(/^##?#? /m)[0]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_>#`-]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (text.length > 40) out.push({ q: head, a: text.slice(0, 800) });
  }
  return out.slice(0, 12);
}

/** External references from a markdown `## Sources` section: `- [title](url)` bullets. */
export function extractCitations(body: string): { name: string; url: string }[] {
  const m = body.split(/^## Sources\s*$/m)[1];
  if (!m) return [];
  const section = m.split(/^## /m)[0];
  const out: { name: string; url: string }[] = [];
  for (const match of section.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
    out.push({ name: match[1], url: match[2] });
  }
  return out.slice(0, 12);
}

/** Strip markdown clutter and collapse whitespace (meta/schema-safe plain text). */
export function cleanText(s: string): string {
  return s
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export { abs, SITE_URL };
