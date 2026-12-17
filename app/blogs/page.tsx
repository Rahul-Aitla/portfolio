import type { Metadata } from 'next';
import Blogs from '@/components/blog/BlogList';
import { getMarkdownSlugs, getMarkdownContent } from '@/lib/markdown';
import { formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { graph, personStub, collectionNode, breadcrumbNode } from '@/lib/seo/schema';
import { abs } from '@/lib/seo/url';

export const metadata: Metadata = {
  title: 'Blog - Thoughts and Tutorials',
  description:
    'Technical writing by Rahul Aitla on voice AI, Deepgram, LiveKit, WebRTC, async job processing and full stack engineering with Python and Next.js.',
  alternates: {
    canonical: '/blogs',
    languages: { en: '/blogs', 'x-default': '/blogs' },
  },
  openGraph: {
    title: 'Blog - Thoughts and Tutorials',
    description:
      'Technical writing by Rahul Aitla on voice AI, Deepgram, LiveKit, WebRTC, async job processing and full stack engineering with Python and Next.js.',
    url: '/blogs',
  },
};

export default async function BlogsPage() {
  const slugs = await getMarkdownSlugs('blog');
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const content = await getMarkdownContent('blog', slug);
      return {
        slug,
        title: content?.meta.title || slug,
        description: content?.meta.description || '',
        image: content?.meta.image || '',
        tags: content?.meta.tags || [],
        date: content?.meta.date || '',
        formattedDate:
          content?.meta.formattedDate || (content?.meta.date ? formatDate(content.meta.date) : ''),
      };
    })
  );

  // Sort posts by date descending
  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const pageUrl = abs('/blogs');

  return (
    <>
      <JsonLd
        graph={graph(
          personStub(),
          collectionNode({
            url: pageUrl,
            name: 'Blog - Thoughts and Tutorials',
            description:
              'Articles on voice AI, real-time systems, full stack development and modern web technologies by Rahul Aitla.',
            items: posts.map((post) => ({
              name: post.title,
              url: abs(`/blogs/${post.slug}`),
            })),
          }),
          breadcrumbNode(pageUrl, [
            { name: 'Home', url: abs('/') },
            { name: 'Blogs' },
          ]),
        )}
      />
      <Blogs posts={posts} />
    </>
  );
}
