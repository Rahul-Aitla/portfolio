import Hero from '@/components/layouts/Hero';
import ExperienceCard from '@/components/experience/ExperienceCard';
import Project from '@/components/projects/Project';
import AboutMe from '@/components/landing/TechSkills';
import Featured from '@/components/landing/Featured';
import Blog from '@/components/blog/Blog';
import CTA from '@/components/landing/CTA';
import Setup from '@/components/landing/Setup';
import Patatap from '@/components/landing/Patatap';
import { getMarkdownSlugs, getMarkdownContent } from '@/lib/markdown';
import { getProjectCardItems } from '@/lib/projects';
import { fetchRepoStars, fetchGitHubContributions } from '@/api/github';
import TopBanner from '@/components/ui/top-banner';
import { formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { graph, personStub, profilePageNode } from '@/lib/seo/schema';
import { abs } from '@/lib/seo/url';
import { site } from '@/config/site';

// Regenerate this page at most once per hour so GitHub stats stay fresh
// without giving up static delivery. (ISR)
export const revalidate = 3600;

const sectionIds = {
  experience: 'experience',
  projects: 'featured-projects',
  skills: 'skills',
  featured: 'featured',
  blog: 'latest-blogs',
  cta: 'contact',
  setup: 'gear',
};

export default async function Home() {
  // 1. Fetch GitHub stats on the server
  const stars = await fetchRepoStars();
  const contributions = await fetchGitHubContributions();

  // 2. Load Blogs dynamically on the server
  const blogSlugs = await getMarkdownSlugs('blog');
  const blogs = await Promise.all(
    blogSlugs.map(async (slug) => {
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
  blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // 3. Load Projects from the markdown-driven data layer (ascending order;
  // ProjectCard reverses so newest render first)
  const projects = await getProjectCardItems();

  return (
    <main className="min-h-screen">
      <JsonLd
        graph={graph(
          personStub(),
          profilePageNode({
            url: abs('/'),
            name: `${site.name} | ${site.jobTitle}`,
            description: site.description,
          }),
        )}
      />
      <TopBanner />

      <Hero stars={stars} />

      <section id={sectionIds.experience}>
        <ExperienceCard />
      </section>

      <section id={sectionIds.projects}>
        <Project projects={projects} />
      </section>

      <section id={sectionIds.skills}>
        <AboutMe />
      </section>

      <section id={sectionIds.featured}>
        <Featured contributions={contributions} />
      </section>

      <section id={sectionIds.blog}>
        <Blog blogs={blogs} limit={4} />
      </section>

      <section id={sectionIds.cta}>
        <CTA />
      </section>

      <section id={sectionIds.setup}>
        <Setup />
      </section>

      <Patatap />
    </main>
  );
}
