import { JsonLd } from './JsonLd';
import { graph, personStub, webpageNode, breadcrumbNode } from '@/lib/seo/schema';
import { abs } from '@/lib/seo/url';

/**
 * Standard WebPage + Breadcrumb schema for simple static pages.
 * Renders nothing visible — JSON-LD only.
 */
export function PageSchema({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description?: string;
}) {
  const url = abs(path);
  const crumbs = path
    .split('/')
    .filter(Boolean)
    .map((seg, i, arr) =>
      i === arr.length - 1
        ? { name }
        : { name: seg[0].toUpperCase() + seg.slice(1), url: abs('/' + arr.slice(0, i + 1).join('/')) },
    );
  return (
    <JsonLd
      graph={graph(
        personStub(),
        webpageNode({ url, name, ...(description ? { description } : {}) }),
        breadcrumbNode(url, [{ name: 'Home', url: abs('/') }, ...crumbs]),
      )}
    />
  );
}
