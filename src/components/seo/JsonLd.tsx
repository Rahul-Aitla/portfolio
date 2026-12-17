/**
 * Renders a JSON-LD @graph. `<` is escaped to `\u003c` so neither user content
 * nor URLs can break out of the script tag.
 */
export function JsonLd({ graph }: { graph: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
      }}
    />
  );
}
