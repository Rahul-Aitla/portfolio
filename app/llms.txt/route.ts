import { getAllBlogs } from '@/lib/blogs';
import { getAllProjects } from '@/lib/projects';
import { site } from '@/config/site';
import { SITE_URL } from '@/lib/seo/url';

const BASE = SITE_URL;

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

  const projectLines = projects
    .slice()
    .reverse() // newest first (data layer sorts ascending by order)
    .map(
      (p) =>
        `- [${p.title}](${BASE}/projects/${p.slug}): ${p.description.replace(/\s+/g, ' ').trim()}` +
        (p.github ? ` Code: ${p.github}` : '') +
        (p.live && !p.live.includes('drive.google.com') ? ` Live: ${p.live}` : ''),
    )
    .join('\n');

  const blogLines = blogs
    .map(
      (b) =>
        `- [${b.title}](${BASE}/blogs/${b.slug}) (${b.date}): ${b.description.replace(/\s+/g, ' ').trim()}`,
    )
    .join('\n');

  const experienceLines = site.experience
    .map(
      (e) =>
        `- ${e.role}, ${e.company} (${formatPeriod(e.start, e.end)}), ${e.location}`,
    )
    .join('\n');

  const body = `# ${site.name} — ${site.jobTitle}

> ${site.description}
>
> Based in ${site.location.city}, ${site.location.country}. Contact: ${site.email}

Full content of every blog post and project case study in one file: ${BASE}/llms-full.txt

## Key facts

- Name: ${site.name}
- Role: ${site.jobTitle}
- Location: ${site.location.city}, ${site.location.region}, ${site.location.country}
- Email: ${site.email}
- Education: ${site.education.degree}, ${site.education.institution}, Kharghar, Navi Mumbai (June 2023 – May 2027 expected), CGPA ${site.education.cgpa}
- Activities: President, ${site.codingClub} (2025-2026); organized hackathons with 200+ participants; ${site.awards[0]}
- Specialties: voice AI agents (Deepgram, LiveKit, Groq), real-time systems (WebRTC), async job processing, full stack development (Python, FastAPI, Next.js, Node.js, React, PostgreSQL, Docker)
- Currently: open to full stack / AI engineering opportunities

## Experience

${experienceLines}

## Questions this site answers

- Who is ${site.name}? → ${BASE}/
- What has ${site.name} built? → ${BASE}/projects
- What is his professional experience? → ${BASE}/work
- What has he written about voice AI, WebRTC and backend systems? → ${BASE}/blogs
- How do you build a voice AI pronunciation analyzer with Deepgram and Groq? → ${BASE}/blogs/voice-ai-pronunciation-analyzer
- How do you stream a remote browser in real time with WebRTC? → ${BASE}/blogs/real-time-browser-streaming-webrtc
- How do you structure async job processing with BullMQ, Redis and Celery? → ${BASE}/blogs/async-job-processing-patterns
- How do you convert voice input into structured AI prompts? → ${BASE}/blogs/voice-to-structured-prompt-pipeline
- How do you contact or hire him? → ${BASE}/contact
- Where is his resume? → ${BASE}/resume

## Projects

${projectLines}

## Blog posts

${blogLines}

## Pages

- [Home](${BASE}/): profile, experience, featured projects and writing
- [Projects](${BASE}/projects): case studies of things he has built
- [Blog](${BASE}/blogs): technical writing on voice AI, real-time systems and backend engineering
- [Work experience](${BASE}/work): internships and professional history
- [Resume](${BASE}/resume): downloadable PDF resume
- [Gear](${BASE}/gear): hardware, software and setup
- [Bookmarks](${BASE}/bookmarks): curated websites and tools
- [Contact](${BASE}/contact): ${site.email}

## Profiles

- GitHub: ${site.profiles.github}
- LinkedIn: ${site.profiles.linkedin}
- X (Twitter): ${site.profiles.x}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
