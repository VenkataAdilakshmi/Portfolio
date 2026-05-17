import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const EMAIL = 'adilakshmiakurathi2901@gmail.com'
const GITHUB_URL = 'https://github.com/VenkataAdilakshmi'
const LINKEDIN_URL = 'https://www.linkedin.com/in/akurathi-venkata-adi-lakshmi'

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeading
          label="Contact"
          title="Let's Work Together"
          subtitle="Open to full-time roles, contract work, and interesting problems."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <p className="text-slate-400 leading-relaxed">
            I'm currently based in Hyderabad and open to both remote and hybrid opportunities. Whether you have
            a specific role in mind or just want to connect — my inbox is open.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-3 px-6 py-3.5 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-semibold rounded-xl transition-all text-sm group"
          >
            <Mail size={16} />
            {EMAIL}
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <div className="pt-4 flex items-center justify-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all text-sm font-medium"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all text-sm font-medium"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
