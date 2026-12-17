import { getMarkdownSlugs, getMarkdownContent } from './markdown';

// Server-only data layer — the single source of truth for project data is the
// markdown frontmatter in src/data/projects/*.md. Do not reintroduce static config arrays.

export type ProjectStatus = 'completed' | 'beta' | 'in-development';

export interface ProjectListItem {
  slug: string;
  /** Short display name, e.g. "Livo" — derived from the title before the first " - " */
  name: string;
  /** Full title from frontmatter, e.g. "Livo - AI Pronunciation Analyzer" */
  title: string;
  subheading: string | null;
  description: string;
  image: string;
  live: string;
  github: string;
  technologies: string[];
  status: ProjectStatus | null;
  /** Manual display order — higher orders render first (newest). Set in frontmatter. */
  order: number;
}

export interface ProjectCardItem {
  id: string;
  title: string;
  subheading: string | null;
  description: string;
  img: { src: string; alt: string };
  links: { website: string; github: string; details: string };
  technologies: Array<{ name: string }>;
  status: ProjectStatus | null;
  details: boolean;
}

function normalizeStatus(raw: unknown): ProjectStatus | null {
  if (typeof raw !== 'string') return null;
  const value = raw.trim().toLowerCase();
  if (value === 'completed') return 'completed';
  if (value === 'beta') return 'beta';
  if (value === 'in development' || value === 'in-development' || value === 'in-progress' || value === 'building') {
    return 'in-development';
  }
  return null;
}

function splitTitle(title: string): { name: string; subheading: string | null } {
  const idx = title.indexOf(' - ');
  if (idx === -1) return { name: title, subheading: null };
  return {
    name: title.slice(0, idx).trim(),
    subheading: title.slice(idx + 3).trim() || null,
  };
}

/** All projects sorted by ascending order field (use .reverse() or descending sort for newest-first display). */
export async function getAllProjects(): Promise<ProjectListItem[]> {
  const slugs = await getMarkdownSlugs('projects');
  const projects = await Promise.all(
    slugs.map(async (slug) => {
      const content = await getMarkdownContent('projects', slug);
      const meta = content?.meta ?? {};
      const fullTitle = meta.title || slug;
      const { name, subheading } = splitTitle(fullTitle);

      return {
        slug,
        name,
        title: fullTitle,
        subheading,
        description: meta.description || '',
        image: meta.image || '',
        live: meta.live || '',
        github: meta.github || '',
        technologies: Array.isArray(meta.technologies) ? meta.technologies : [],
        status: normalizeStatus(meta.status),
        order: typeof meta.order === 'number' ? meta.order : 0,
      } satisfies ProjectListItem;
    })
  );

  return projects.sort((a, b) => a.order - b.order);
}

/** Shape consumed by ProjectCard / ProjectList. */
export async function getProjectCardItems(): Promise<ProjectCardItem[]> {
  const projects = await getAllProjects();
  return projects.map((p) => ({
    id: p.slug,
    title: p.name,
    subheading: p.subheading,
    description: p.description,
    img: { src: p.image, alt: p.title },
    links: {
      website: p.live,
      github: p.github,
      details: `/projects/${p.slug}`,
    },
    technologies: p.technologies.map((name) => ({ name })),
    status: p.status,
    details: true,
  }));
}

/** Slim serializable shape for navigation UI (command palette, prev/next). Newest first. */
export async function getProjectNavItems(): Promise<Array<{ slug: string; title: string }>> {
  const projects = await getAllProjects();
  return projects
    .slice()
    .sort((a, b) => b.order - a.order)
    .map((p) => ({ slug: p.slug, title: p.name }));
}
