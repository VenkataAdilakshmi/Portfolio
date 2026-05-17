export interface SkillGroup {
  label: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'Angular', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'],
  },
  {
    label: 'Backend',
    skills: ['NestJS', 'Node.js', 'RESTful APIs'],
  },
  {
    label: 'Database',
    skills: ['PostgreSQL', 'pgAdmin'],
  },
  {
    label: 'Testing',
    skills: ['Jest', 'WebdriverIO'],
  },
  {
    label: 'Tools & Platforms',
    skills: ['Git', 'Postman', 'Figma', 'Jira', 'VS Code', 'Vercel'],
  },
  {
    label: 'Architecture',
    skills: ['Micro-Frontend Architecture', 'Agile / Scrum', 'Component-Driven Development'],
  },
]
