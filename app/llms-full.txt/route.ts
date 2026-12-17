import { getAllBlogs } from '@/lib/blogs';
import { getAllProjects } from '@/lib/projects';
import { getMarkdownContent } from '@/lib/markdown';
import { site } from '@/config/site';
import { SITE_URL } from '@/lib/seo/url';

const BASE = SITE_URL;

function toText(md: string): string {
  return md
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const formatPeriod = (start: string, end?: string) => {
  const fmt = (d: string) => {
    const [y, m] = d.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[+m - 1]} ${y}`;
  };
  return `${fmt(start)} – ${end ? fmt(end) : 'present'}`;
};

export async function GET() {
  const [blogs, projects] = await Promise.all([getAllBlogs(), getAllProjects()]);

  const parts: string[] = [
    `# ${site.name} — ${site.jobTitle}`,
    ``,
    `${site.description}`,
    ``,
    `Location: ${site.location.city}, ${site.location.region}, ${site.location.country}. Email: ${site.email}. GitHub: ${site.profiles.github}. LinkedIn: ${site.profiles.linkedin}. X: ${site.profiles.x}.`,
    ``,
    `This file contains the full text of every blog post and project case study on ${BASE}.`,
    ``,
    `Skills: ${site.skills.join(', ')}.`,
    ``,
    `Education: ${site.education.degree}, ${site.education.institution}, Kharghar, Navi Mumbai (June 2023 – May 2027 expected), CGPA ${site.education.cgpa}. President, ${site.codingClub} (2025-2026); ${site.awards[0]}.`,
  ];

  parts.push(
    `\n${'='.repeat(72)}\nEXPERIENCE\n${BASE}/work\n${'='.repeat(72)}\n`,
    site.experience
      .map((e) => `• ${e.role}, ${e.company} (${formatPeriod(e.start, e.end)}), ${e.location}`)
      .join('\n'),
  );

  for (const p of projects.slice().reverse()) {
    const md = await getMarkdownContent('projects', p.slug);
    parts.push(
      `\n${'='.repeat(72)}\nPROJECT: ${p.title}\n${BASE}/projects/${p.slug}\n${'='.repeat(72)}\n`,
      p.description,
      p.technologies.length ? `\nTechnologies: ${p.technologies.join(', ')}` : '',
      p.github ? `\nCode: ${p.github}` : '',
      md?.content ? `\n${toText(md.content)}` : '',
    );
  }

  for (const b of blogs) {
    const md = await getMarkdownContent('blog', b.slug);
    parts.push(
      `\n${'='.repeat(72)}\nBLOG POST: ${b.title} (${b.date})\n${BASE}/blogs/${b.slug}\n${'='.repeat(72)}\n`,
      md?.content ? toText(md.content) : b.description,
    );
  }

  parts.push(
    `\n${'='.repeat(72)}\nContact: ${site.email} · ${BASE}/contact\n`,
  );

  return new Response(parts.filter(Boolean).join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
