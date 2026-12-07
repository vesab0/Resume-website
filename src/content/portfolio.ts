export type Badge = {
  name: string
  logo?: string
}

export type BadgeGroup = {
  title: string
  badges: Badge[]
}

export type SectionItem = {
  title: string
  subtitle?: string
  date?: string
  location?: string
  details?: string[]
  logo?: string
  logoClassName?: string
}

export type ProjectCard = {
  title: string
  href: string
  image: string
  description: string
  badges: Badge[]
}

export type ProfileSection = {
  title: string
  kind: 'timeline' | 'projects' | 'text'
  body?: string
  items: SectionItem[]
  projectCards?: ProjectCard[]
}

export const sectionNavItems = ['Home', 'Tech Stack', 'About Me', 'Experience', 'Education', 'Projects', 'Extracurricular'] as const

export const badgeGroups: BadgeGroup[] = [
  {
    title: 'Languages',
    badges: [
      {
        name: 'Python',
        logo: 'python',
      },
      {
        name: 'SQL',
        logo: 'mysql',
      },
      {
        name: 'JavaScript',
        logo: 'javascript',
      },
      {
        name: 'TypeScript',
        logo: 'typescript',
      },
    ],
  },
  {
    title: 'Backend',
    badges: [
      {
        name: 'FastAPI',
        logo: 'fastapi',
      },
      {
        name: 'Django',
        logo: 'django',
      },
      {
        name: 'Node.js',
        logo: 'nodedotjs',
      },
      { name: 'REST API Design' },
      { name: 'Authentication' },
      { name: 'Background Jobs' },
      { name: 'Caching' },
    ],
  },
  {
    title: 'Databases',
    badges: [
      {
        name: 'PostgreSQL',
        logo: 'postgresql',
      },
      {
        name: 'Redis',
        logo: 'redis',
      },
      { name: 'Schema Design' },
    ],
  },
  {
    title: 'Frontend',
    badges: [
      { name: 'React', logo: 'react' },
      { name: 'Next.js', logo: 'nextdotjs' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' },
    ],
  },
  {
    title: 'Tools & Infra',
    badges: [
      {
        name: 'Docker',
        logo: 'docker',
      },
      { name: 'CI/CD', logo: 'githubactions' },
      {
        name: 'Git',
        logo: 'git',
      },
      {
        name: 'Linux',
        logo: 'linux',
      },
      {
        name: 'Vercel',
        logo: 'vercel',
      },
      {
        name: 'Cursor',
        logo: 'cursor',
      },
      {
        name: 'Claude Code',
        logo: 'Claude',
      },
    ],
  },
]

export const profileSections: ProfileSection[] = [
  {
    title: 'About Me',
    kind: 'text',
    body: 'Python backend engineer with 17 months of production experience building FastAPI, Django, and PostgreSQL systems, including LLM-powered features such as RAG over patient records and AI candidate scoring. CS student at UBT specializing in AI and Machine Learning (graduating 2027). Contributing member of FLOSSK and organizer of local game jams and tech events.',
    items: [],
  },
  {
    title: 'Experience',
    kind: 'timeline',
    items: [
      {
        title: 'Asaasin AI',
        subtitle: 'Software Engineer (Backend)',
        date: 'April 2025 – September 2026',
        location: 'Prishtina, Kosova',
        logo: '/logo-asaasin.png',
        logoClassName:
          'h-9 w-9 object-contain grayscale [filter:brightness(0)_invert(1)] opacity-90',
        details: [
          'Built a production RAG system over 10+ years of patient records using OpenAI, pgvector, and PostgreSQL, structuring sensitive medical data and X-ray model outputs for delivery through REST APIs.',
          'Built and maintained backend services in FastAPI, Django, and Node.js with PostgreSQL schemas powering multi-role dashboards and external integrations.',
          'Developed backend services for an AI hiring platform integrating resume scoring, candidate matching, and real-time video transcription with Whisper-based pipelines.',
          'Designed a Redis-backed caching and background job pipeline for a Meta Ads analytics platform, pre-syncing metrics for near-instant dashboard load times.',
          'Owned architecture across multiple systems, including Dockerized deployments, CI/CD pipelines, and shared infrastructure used by the whole engineering team.',
        ],
      },
      {
        title: 'JCoders Academy',
        subtitle: 'Assistant Programming Instructor',
        date: 'February 2024 – September 2024',
        location: 'Prishtina, Kosova',
        logo: '/logo-jcoders.png',
        logoClassName:
          'h-9 w-9 object-contain grayscale contrast-200 [filter:grayscale(1)_invert(1)] mix-blend-lighten',
        details: ['Assisted lead instructors in teaching web development and Python to kids and high school students.'],
      },
    ],
  },
  {
    title: 'Education',
    kind: 'timeline',
    items: [
      {
        title: 'UBT - University for Business and Technology',
        subtitle: 'Bachelor of Science in Computer Science and Engineering – Specialization: AI and Machine Learning',
        date: '2024 – 2027 (Expected)',
        location: 'Prishtina, Kosova',
        logo: '/logo-ubt.png',
        logoClassName:
          'h-9 w-9 object-contain [filter:grayscale(1)_invert(1)_contrast(180%)] mix-blend-screen opacity-90',
      },
    ],
  },
  {
    title: 'Projects',
    kind: 'projects',
    items: [],
    projectCards: [
      {
        title: 'Twin Peaks Cinema',
        href: 'https://github.com/vesab0/Cinema-management',
        image: '/project-twin-peaks.png',
        description:
          'Full-stack cinema platform with payments and a from-scratch recommendation API that emails you when a new movie matches your taste.',
        badges: [
          { name: 'React', logo: 'react' },
          { name: '.NET', logo: 'dotnet' },
          { name: 'FastAPI', logo: 'fastapi' },
          { name: 'Stripe', logo: 'stripe' },
          { name: 'SendGrid' },
          { name: 'S3' },
          { name: 'Google Auth', logo: 'google' },
          { name: 'Docker', logo: 'docker' },
          { name: 'MySQL', logo: 'mysql' },
        ],
      },
      {
        title: 'Insignia',
        href: 'https://insignia-ruby.vercel.app/',
        image: '/project-insignia.png',
        description:
          'Code review platform that uses an LLM to score every merged PR by author role and seniority, with custom rules per org.',
        badges: [
          { name: 'GitHub Webhooks', logo: 'github' },
          { name: 'OpenAI' },
          { name: 'React', logo: 'react' },
          { name: 'FastAPI', logo: 'fastapi' },
          { name: 'PostgreSQL', logo: 'postgresql' },
          { name: 'Docker', logo: 'docker' },
        ],
      },
    ],
  },
  {
    title: 'Extracurricular',
    kind: 'timeline',
    items: [
      {
        title: 'FLOSSK – Free Libre Open Source Software Kosovo',
        subtitle: 'Contributing Member',
        date: 'February 2026 – Present',
        logo: '/logo-flossk.png',
        logoClassName:
          'h-9 w-9 object-contain [filter:grayscale(1)_invert(1)_contrast(180%)] mix-blend-screen opacity-90',
        details: [
          "Lead of Spindown Games, FLOSSK's open source game development branch, building games and growing a local developer community.",
          'Volunteer lead and organizing team member at Software Freedom Kosova.',
        ],
      },
    ],
  },
]

export function badgeUrl(name: string, logo?: string) {
  const encodedName = encodeURIComponent(name).replace(/%20/g, '_')
  const base = `https://img.shields.io/badge/${encodedName}-black?style=for-the-badge`

  if (!logo) {
    return `${base}&logoColor=white`
  }

  return `${base}&logo=${logo}&logoColor=white`
}