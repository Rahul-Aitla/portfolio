/**
 * LOCKED FACTS, single source of truth. Do not hard-code these elsewhere.
 * Every schema, llms.txt, meta tag and sitemap entry reads from this file.
 * Keep every value factual — schema and AI-crawler copy is generated verbatim.
 */
export const site = {
  name: 'Rahul Aitla',
  firstName: 'Rahul',
  jobTitle: 'Full Stack & AI Engineer',
  tagline: 'Full Stack & AI Engineer building automation systems and AI-powered products.',
  description:
    'Rahul Aitla is a Full Stack & AI Engineer in Mumbai, India building voice AI agents, real-time systems and automation products with Python, Next.js and FastAPI.',
  location: {
    city: 'Mumbai',
    region: 'Maharashtra',
    country: 'India',
    countryCode: 'IN',
  },
  email: 'aitlarahul@gmail.com',
  // Public profile URLs. These feed sameAs everywhere — keep them canonical.
  profiles: {
    github: 'https://github.com/Rahul-Aitla',
    linkedin: 'https://www.linkedin.com/in/rahul-aitla/',
    x: 'https://x.com/RahulAitla',
  },
  xHandle: '@RahulAitla',
  // IndexNow key (Bing/Yandex instant indexing). Verification file: public/<key>.txt
  indexNowKey: 'a3f8c1e94b7d42f6b5e09d83c71a6f24',
  skills: [
    'Python',
    'TypeScript',
    'JavaScript',
    'Next.js',
    'React',
    'Node.js',
    'FastAPI',
    'PostgreSQL',
    'Docker',
    'Prisma',
    'Tailwind CSS',
    'LiveKit',
    'Deepgram',
    'LLM integration',
    'Voice AI',
    'Real-time systems',
  ],
  experience: [
    {
      company: 'Assista',
      companyUrl: 'https://assista.com',
      role: 'Backend & AI Engineer Intern',
      start: '2025-12',
      end: '2026-03',
      location: 'Delaware, US (Remote)',
    },
    {
      company: 'Macksofy Technologies',
      companyUrl: 'https://macksofy.com',
      role: 'Web Developer Intern',
      start: '2025-04',
      end: '2025-10',
      location: 'Mumbai (Hybrid)',
    },
    {
      company: 'Tokihub',
      companyUrl: 'https://tokihub.com',
      role: 'UI/UX Developer Intern',
      start: '2025-02',
      end: '2025-03',
      location: 'Bangalore (Remote)',
    },
  ],
  // Verified against Rahul_Aitla_resume.pdf and engineering.saraswatikharghar.edu.in (2026-12-17).
  education: {
    institution: 'Saraswati College of Engineering (SCOE)',
    institutionUrl: 'https://engineering.saraswatikharghar.edu.in/',
    degree: 'Bachelor of Engineering in Computer Science & Engineering (Data Science)',
    start: '2023-06',
    end: '2027-05', // expected graduation
    cgpa: '7.89/10',
    coursework: ['OS', 'DBMS', 'DSA', 'OOPs', 'AWS', 'AI', 'ML'],
  },
  awards: ['Top 30, Monad Web3 Hackathon'],
  // President of the SCOE Coding Club 2025-2026, organized hackathons with 200+ participants.
  codingClub: 'SCOE Coding Club',
} as const;
