export interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
  projects: {
    name: string
    stack: string
    highlights: string[]
  }[]
}

export const experiences: ExperienceItem[] = [
  {
    company: 'Divami Design Labs',
    role: 'Software Engineer',
    period: 'Jan 2023 – Present',
    location: 'Hyderabad, India',
    bullets: [
      'Promoted from intern to full-time within 6 months based on performance',
      'Delivered across 4 client engagements spanning supply chain, aerospace, manufacturing, and QE domains',
      'Awarded Rising Star of the Year (2023), Rockstar of the Month, and Super Squad of the Month',
    ],
    projects: [
      {
        name: 'Blue Yonder – Planning Space',
        stack: 'React.js · TypeScript · WebdriverIO · Micro-Frontend',
        highlights: [
          'Architected reusable micro-frontend UI components improving cross-team reusability',
          'Engineered responsive, accessible layouts — reduced UI defects by ~25% post-release',
          'Built end-to-end automated test suite achieving ~80% test coverage',
        ],
      },
      {
        name: 'AURA – Collins Aerospace (POC)',
        stack: 'NestJS · PostgreSQL · pgAdmin',
        highlights: [
          'Designed and developed RESTful API endpoints for aerospace data platform',
          'Optimized complex PostgreSQL queries via pgAdmin, reducing response time',
        ],
      },
      {
        name: 'Levers for Change – Manufacturing Analytics',
        stack: 'Angular · NestJS · TypeScript',
        highlights: [
          'Built 10+ interactive dashboards visualizing real-time machine performance and KPIs',
          'Integrated real-time production analytics, eliminating manual reporting',
          'Contributed full-stack: Angular frontend + NestJS backend',
        ],
      },
      {
        name: 'Synopsys – Quality Engineering (Internship)',
        stack: 'Angular · Jest',
        highlights: [
          'Authored comprehensive Jest unit tests achieving ~90% code coverage',
          'Identified edge-case bugs pre-production, contributing to measurable defect reduction',
        ],
      },
    ],
  },
]
