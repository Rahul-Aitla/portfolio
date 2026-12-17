/**
 * lib/seo/meta.ts — title + description fitters.
 * TITLE_MAX applies to the rendered <title> after the layout template
 * appends " | Rahul Aitla" to plain-string titles.
 */

const SUFFIX = ' | Rahul Aitla';
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 160;

/**
 * Pick the longest title that fits TITLE_MAX once rendered:
 * 1. `base` as a plain string → layout adds the site-name suffix.
 * 2. `base` alone via `absolute` (no suffix) when the suffix overflows.
 * 3. the first fallback that fits, rendered absolutely.
 */
export function seoTitle(
  base: string,
  ...fallbacks: (string | undefined)[]
): string | { absolute: string } {
  if (base.length + SUFFIX.length <= TITLE_MAX) return base;
  if (base.length <= TITLE_MAX) return { absolute: base };
  for (const f of fallbacks) {
    if (f && f.length <= TITLE_MAX) return { absolute: f };
  }
  return { absolute: base };
}

/** Strip markdown/HTML clutter and collapse whitespace for meta text. */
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

/**
 * Fit page copy to DESC_MIN–DESC_MAX: trim at the last sentence boundary
 * when possible, else at a word boundary with an ellipsis; append `tail`
 * when the source is under DESC_MIN.
 */
export function fitDescription(text: string, tail?: string): string {
  let out = cleanText(text).replace(/…\s*$/, '').trim();
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  if (out.length > DESC_MAX) {
    const cut = out.slice(0, DESC_MAX);
    const sent = cut.match(/[\s\S]*[.!?](?=\s|$)/);
    out =
      sent && sent[0].trim().length >= DESC_MIN
        ? sent[0].trim()
        : out
            .slice(0, DESC_MAX - 1)
            .replace(/\s+\S*$/, '')
            .trim() + '…';
  }
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  return out;
}
