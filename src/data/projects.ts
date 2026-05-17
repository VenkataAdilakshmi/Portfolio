export interface Project {
  title: string
  client: string
  domain: string
  domainColor: string
  problem: string
  description: string
  stack: string[]
  metrics: string[]
  isPrivate: boolean
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    title: 'Planning Space',
    client: 'Blue Yonder',
    domain: 'Supply Chain',
    domainColor: 'blue',
    problem:
      'Large enterprise supply chain platform needed reusable, consistent UI components shared across multiple teams and products.',
    description:
      'Architected and delivered a reusable micro-frontend UI component library using React.js and TypeScript, enabling cross-team component reuse and dramatically improving UI consistency.',
    stack: ['React.js', 'TypeScript', 'WebdriverIO', 'Micro-Frontend'],
    metrics: [
      '~25% reduction in user-reported UI defects post-release',
      '~80% automated test coverage via WebdriverIO',
      'Reusable component library adopted across multiple teams',
    ],
    isPrivate: true,
  },
  {
    title: 'AURA',
    client: 'Collins Aerospace',
    domain: 'Aerospace',
    domainColor: 'cyan',
    problem:
      'Proof-of-concept aerospace data platform needed a structured API layer to enable reliable data exchange between frontend and database.',
    description:
      'Designed and developed RESTful API endpoints using NestJS for an aerospace data platform POC. Optimized complex PostgreSQL queries to improve data retrieval speed and reliability.',
    stack: ['NestJS', 'PostgreSQL', 'pgAdmin', 'REST APIs'],
    metrics: [
      'Structured data exchange across frontend and DB layers',
      'Optimized PostgreSQL queries reducing average response time',
      'Reliable API foundation for aerospace-grade data requirements',
    ],
    isPrivate: true,
  },
  {
    title: 'Manufacturing Analytics Platform',
    client: 'Levers for Change (LFC)',
    domain: 'Manufacturing',
    domainColor: 'emerald',
    problem:
      'Manufacturing clients relied on manual reporting to track machine performance — slow, error-prone, and blocking fast operational decisions.',
    description:
      'Built 10+ interactive dashboards for real-time machine performance and operational KPI visualization. Contributed across both frontend (Angular) and backend (NestJS) layers end-to-end.',
    stack: ['Angular', 'NestJS', 'TypeScript', 'REST APIs'],
    metrics: [
      '10+ interactive dashboards delivered for production clients',
      'Real-time machine performance KPI visualization',
      'Eliminated manual reporting — faster operational decisions',
    ],
    isPrivate: true,
  },
  {
    title: 'Quality Engineering Suite',
    client: 'Synopsys',
    domain: 'Quality Engineering',
    domainColor: 'violet',
    problem:
      'Large-scale Angular codebase lacked comprehensive test coverage, creating risk of undetected regressions before production releases.',
    description:
      'Authored comprehensive Jest unit tests across multiple Angular modules. Identified and flagged edge-case bugs during testing, contributing to measurable defect reduction before releases.',
    stack: ['Angular', 'Jest', 'TypeScript'],
    metrics: [
      '~90% code coverage achieved across Angular modules',
      'Edge-case bugs flagged before production — measurable defect reduction',
      'Significantly improved codebase reliability and confidence',
    ],
    isPrivate: true,
  },
]
