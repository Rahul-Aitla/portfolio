/** git last-modified / first-commit dates (YYYY-MM-DD) for a repo-relative file. */
import { execSync } from 'node:child_process';

const cache = new Map<string, string>();

export function gitDate(relPath: string, fallback = ''): string {
  const hit = cache.get(relPath);
  if (hit) return hit;
  let d = fallback;
  try {
    const out = execSync(`git log -1 --format=%cs -- "${relPath}"`, {
      cwd: process.cwd(),
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) d = out;
  } catch {
    /* git unavailable → fallback */
  }
  cache.set(relPath, d);
  return d;
}

/** git first-commit date (YYYY-MM-DD) — used as "Published". */
export function gitDateFirst(relPath: string, fallback = ''): string {
  const hit = cache.get('first:' + relPath);
  if (hit) return hit;
  let d = fallback;
  try {
    const out = execSync(`git log --follow --format=%cs -- "${relPath}"`, {
      cwd: process.cwd(),
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim()
      .split('\n')
      .filter(Boolean)
      .pop();
    if (out && /^\d{4}-\d{2}-\d{2}$/.test(out)) d = out;
  } catch {
    /* git unavailable → fallback */
  }
  cache.set('first:' + relPath, d);
  return d;
}
