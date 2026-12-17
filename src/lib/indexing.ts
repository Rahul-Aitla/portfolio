// Indexing rule: production deployments are always indexable, no env var
// needed. Preview deployments and local dev stay noindexed (duplicate-content
// protection) unless NEXT_PUBLIC_ALLOW_INDEXING="true" is set explicitly.
export const isIndexable =
  process.env.VERCEL_ENV === 'production' ||
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true' ||
  (!process.env.VERCEL_ENV && process.env.NODE_ENV === 'production');
