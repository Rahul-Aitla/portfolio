import type { Metadata } from 'next';
import Projects from '@/components/projects/ProjectList';
import { getProjectCardItems } from '@/lib/projects';
import { JsonLd } from '@/components/seo/JsonLd';
import { graph, personStub, collectionNode, breadcrumbNode } from '@/lib/seo/schema';
import { abs } from '@/lib/seo/url';

export const metadata: Metadata = {
  title: 'Projects | My Work',
  description:
    'Projects by Rahul Aitla — voice AI agents, real-time browser streaming, async pipelines and full stack products built with Python, Next.js and Docker.',
  alternates: {
    canonical: '/projects',
    languages: { en: '/projects', 'x-default': '/projects' },
  },
  openGraph: {
    title: 'Projects | My Work',
    description:
      'Projects by Rahul Aitla — voice AI agents, real-time browser streaming, async pipelines and full stack products built with Python, Next.js and Docker.',
    url: '/projects',
  },
};

export default async function ProjectsPage() {
  const projects = await getProjectCardItems();

  const pageUrl = abs('/projects');

  return (
    <>
      <JsonLd
        graph={graph(
          personStub(),
          collectionNode({
            url: pageUrl,
            name: 'Projects | My Work',
            description:
              'AI-powered products, voice agents, real-time systems and full stack applications built by Rahul Aitla.',
            items: projects.map((project) => ({
              name: project.title,
              url: abs(`/projects/${project.id}`),
            })),
          }),
          breadcrumbNode(pageUrl, [
            { name: 'Home', url: abs('/') },
            { name: 'Projects' },
          ]),
        )}
      />
      <Projects projects={projects} />
    </>
  );
}
