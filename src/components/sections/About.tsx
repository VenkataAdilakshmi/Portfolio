import { motion } from 'framer-motion'
import { Trophy, Star, Users, Code2 } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const stats = [
  { icon: Code2, value: '3+', label: 'Years Experience', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { icon: Trophy, value: '1st', label: 'Interns Hackathon Champion', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { icon: Star, value: '2023', label: 'Rising Star of the Year', color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
  { icon: Users, value: '90%', label: 'Test Coverage Delivered', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
]

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="About" title="Who I Am" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-slate-200 mb-4">
              Full Stack Developer with domain depth
            </h3>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I'm a Full Stack Developer with 3+ years at{' '}
                <span className="text-slate-200 font-medium">Divami Design Labs</span>, where I've shipped
                production-grade features across four enterprise client engagements — spanning supply chain
                management, aerospace, manufacturing analytics, and quality engineering.
              </p>
              <p>
                My work sits at the intersection of frontend engineering and backend API design. I build with{' '}
                <span className="text-slate-200 font-medium">React, TypeScript, and NestJS</span>, with a strong
                focus on accessible UIs, reusable component architecture, and test coverage that actually means
                something.
              </p>
              <p>
                I think in systems — from micro-frontend architecture to PostgreSQL query optimization — and care
                about shipping features that reduce bugs, speed up decisions, and hold up at scale.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Education</h4>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 shrink-0">
                  <Code2 size={16} className="text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold text-slate-200 text-sm">
                    B.Tech — Computer Science & Engineering
                  </p>
                  <p className="text-slate-400 text-sm">
                    LakiReddy Bali Reddy College of Engineering
                  </p>
                  <p className="text-slate-500 text-xs mt-0.5">2019 – 2023</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Recognition</h4>
              <ul className="space-y-2">
                {[
                  { award: 'Interns Hackathon Champion', detail: 'Feb 2023 · 1st place among all interns' },
                  { award: 'Rising Star of the Year', detail: '2023 · Outstanding first-year performance' },
                  { award: 'Rockstar of the Month', detail: 'Efficient problem-solving & quality delivery' },
                  { award: 'Super Squad of the Month', detail: 'Exceptional team contributions — LFC project' },
                ].map((item) => (
                  <li key={item.award} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <div>
                      <span className="text-sm font-medium text-slate-200">{item.award}</span>
                      <span className="text-xs text-slate-500 block">{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 text-center"
            >
              <div className={`inline-flex p-2.5 rounded-xl ${stat.bg} mb-3`}>
                <stat.icon size={20} className={stat.color} />
              </div>
              <p className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
              <p className="text-xs text-slate-400 leading-tight">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
