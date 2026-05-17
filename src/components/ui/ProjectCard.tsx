import { Lock, ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Project } from '../../data/projects'

const domainColors: Record<string, string> = {
  blue: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  violet: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
}

const stackColors: Record<string, string> = {
  'React.js': 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  TypeScript: 'bg-blue-700/10 text-blue-200 border-blue-700/20',
  Angular: 'bg-red-500/10 text-red-300 border-red-500/20',
  NestJS: 'bg-red-700/10 text-red-300 border-red-700/20',
  PostgreSQL: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  Jest: 'bg-green-600/10 text-green-300 border-green-600/20',
  WebdriverIO: 'bg-orange-500/10 text-orange-300 border-orange-500/20',
}

function getStackClass(tech: string) {
  return stackColors[tech] ?? 'bg-slate-700/50 text-slate-300 border-slate-600/30'
}

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-4 gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${domainColors[project.domainColor]}`}
            >
              {project.domain}
            </span>
            {project.isPrivate && (
              <span className="flex items-center gap-1 text-xs text-slate-500 px-2 py-0.5 rounded-full bg-slate-700/50 border border-slate-600/30">
                <Lock size={10} />
                NDA
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-slate-50 group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-slate-400">{project.client}</p>
        </div>
        <div className="flex gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors"
            >
              <Github size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="text-sm text-slate-400 mb-4 leading-relaxed">{project.problem}</p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${getStackClass(tech)}`}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Impact</p>
        {project.metrics.map((metric, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
            <p className="text-sm text-slate-300">{metric}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
