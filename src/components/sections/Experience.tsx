import { motion } from 'framer-motion'
import { Briefcase, ChevronRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { experiences } from '../../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Experience"
          title="Career Journey"
          subtitle="From intern to engineer — shipping across 4 enterprise products in 3 years"
        />

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-700/50" />

          {experiences.map((exp) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative pl-16 pb-4"
            >
              <div className="absolute left-0 top-1 flex items-center justify-center w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <Briefcase size={18} className="text-blue-400" />
              </div>

              <div className="mb-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold text-slate-100">{exp.company}</h3>
                  <span className="text-xs text-slate-500 font-medium">{exp.location}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-sm font-medium text-blue-400">{exp.role}</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-sm text-slate-400">{exp.period}</span>
                </div>
              </div>

              <div className="mt-3 space-y-1 mb-6">
                {exp.bullets.map((bullet, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <ChevronRight size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-400">{bullet}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {exp.projects.map((project, projIdx) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: projIdx * 0.08 }}
                    className="bg-slate-800/40 border border-slate-700/40 rounded-xl p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <h4 className="text-sm font-semibold text-slate-200">{project.name}</h4>
                      <span className="text-xs text-slate-500 font-mono shrink-0">{project.stack}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-slate-500 shrink-0" />
                          <span className="text-xs text-slate-400 leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
