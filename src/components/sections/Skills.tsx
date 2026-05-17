import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { skillGroups } from '../../data/skills'

const groupColors: Record<string, string> = {
  Frontend: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  Backend: 'text-red-400 bg-red-400/10 border-red-400/20',
  Database: 'text-sky-400 bg-sky-400/10 border-sky-400/20',
  Testing: 'text-green-400 bg-green-400/10 border-green-400/20',
  'Tools & Platforms': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  Architecture: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
}

const badgeColors: Record<string, string> = {
  Frontend: 'bg-blue-500/10 text-blue-200 border-blue-500/20 hover:bg-blue-500/20',
  Backend: 'bg-red-500/10 text-red-200 border-red-500/20 hover:bg-red-500/20',
  Database: 'bg-sky-500/10 text-sky-200 border-sky-500/20 hover:bg-sky-500/20',
  Testing: 'bg-green-500/10 text-green-200 border-green-500/20 hover:bg-green-500/20',
  'Tools & Platforms': 'bg-orange-500/10 text-orange-200 border-orange-500/20 hover:bg-orange-500/20',
  Architecture: 'bg-violet-500/10 text-violet-200 border-violet-500/20 hover:bg-violet-500/20',
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          subtitle="The tools I use to build production-grade applications"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5"
            >
              <span
                className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border mb-4 ${groupColors[group.label]}`}
              >
                {group.label}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-default ${badgeColors[group.label]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
