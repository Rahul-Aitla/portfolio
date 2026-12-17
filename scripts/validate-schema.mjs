/**
 * scripts/validate-schema.mjs — crawls the built site, extracts every
 * <script type="application/ld+json">, and verifies:
 *   - each block parses cleanly
 *   - every "@id" reference resolves in the page graph or the site-wide ids
 *   - no empty strings / arrays / objects
 * Prints a per-page @type summary; exits non-zero on any error.
 * No dependencies — regex extraction is sufficient for well-formed JSON-LD.
 *
 * Usage: BASE=http://localhost:3000 node scripts/validate-schema.mjs
 */
const BASE = process.env.BASE ?? 'http://localhost:3000';
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rahulaitla.vercel.app').replace(/\/$/, '');
const SITE_IDS = new Set([`${SITE_URL}/#website`, `${SITE_URL}/#rahul-aitla`]);

async function get(path) {
  try {
    const r = await fetch(`${BASE}${path}`, { signal: AbortSignal.timeout(10_000) });
    return r.ok ? await r.text() : null;
  } catch {
    return null;
  }
}

function extractLdBlocks(html) {
  const blocks = [];
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    // unescape the \u003c escaping Next/React applies
    blocks.push(m[1].replace(/\\u003c/g, '<'));
  }
  return blocks;
}

function extractLinks(html) {
  const links = new Set();
  const re = /href="(\/[^"#?]*)"/g;
  let m;
  while ((m = re.exec(html))) {
    const href = m[1].replace(/\/$/, '') || '/';
    if (
      !href.startsWith('/api') &&
      !href.startsWith('/_next') &&
      !href.startsWith('/images') &&
      !/\.(png|jpg|jpeg|webp|avif|svg|ico|pdf|xml|txt|webmanifest)$/i.test(href)
    ) {
      links.add(href);
    }
  }
  return [...links];
}

function checkNoEmpty(v, path, errs) {
  if (v === '' || v === null) errs.push(`empty value at ${path}`);
  if (Array.isArray(v)) {
    if (!v.length) errs.push(`empty array at ${path}`);
    v.forEach((x, i) => checkNoEmpty(x, `${path}[${i}]`, errs));
  } else if (v && typeof v === 'object') {
    if (!Object.keys(v).length) errs.push(`empty object at ${path}`);
    Object.entries(v).forEach(([k, x]) => checkNoEmpty(x, `${path}.${k}`, errs));
  }
}

function collectIdsAndRefs(v, ids, refs) {
  if (Array.isArray(v)) {
    v.forEach((x) => collectIdsAndRefs(x, ids, refs));
  } else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) {
      if (k === '@id' && typeof x === 'string') {
        if (Object.keys(v).length === 1) refs.push(x);
        else ids.add(x);
      } else {
        collectIdsAndRefs(x, ids, refs);
      }
    }
  }
}

async function main() {
  const SEED = ['/', '/blogs', '/projects', '/work', '/contact', '/gear', '/bookmarks', '/resume'];
  const seen = new Set();
  const queue = [...SEED];
  const pages = [];

  while (queue.length && pages.length < 100) {
    const p = queue.shift();
    if (seen.has(p)) continue;
    seen.add(p);
    const html = await get(p);
    if (!html) {
      console.error(`✗ ${p} — fetch failed`);
      process.exitCode = 1;
      continue;
    }
    pages.push({ path: p, html });
    for (const href of extractLinks(html)) {
      if (!seen.has(href)) queue.push(href);
    }
  }

  let totalErrors = 0;

  for (const { path, html } of pages) {
    const errs = [];
    const blocks = extractLdBlocks(html);
    const types = [];

    if (!blocks.length) {
      errs.push('no JSON-LD block found');
    }

    for (const raw of blocks) {
      let data;
      try {
        data = JSON.parse(raw);
      } catch (e) {
        errs.push(`JSON parse failed: ${e.message}`);
        continue;
      }
      const nodes = data['@graph'] ?? [data];
      const ids = new Set();
      const refs = [];
      collectIdsAndRefs(nodes, ids, refs);
      for (const r of refs) {
        if (!ids.has(r) && !SITE_IDS.has(r)) {
          errs.push(`unresolved @id reference: ${r}`);
        }
      }
      checkNoEmpty(nodes, '@graph', errs);
      for (const n of nodes) {
        if (n && typeof n === 'object' && n['@type']) {
          types.push(Array.isArray(n['@type']) ? n['@type'].join('+') : n['@type']);
        }
      }
    }

    if (errs.length) {
      totalErrors += errs.length;
      console.error(`✗ ${path}\n  ${errs.join('\n  ')}`);
    } else {
      console.log(`✓ ${path} — ${types.join(', ')}`);
    }
  }

  console.log(`\n${pages.length} pages crawled, ${totalErrors} errors`);
  if (totalErrors) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
