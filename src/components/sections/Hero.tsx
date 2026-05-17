import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react'

const GITHUB_URL = 'https://github.com/VenkataAdilakshmi'
const LINKEDIN_URL = 'https://www.linkedin.com/in/akurathi-venkata-adi-lakshmi'
const EMAIL = 'adilakshmiakurathi2901@gmail.com'
const RESUME_PDF = '/resume.pdf'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">
                Open to opportunities
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold text-slate-50 leading-tight mb-2">
              Venkata Adi
            </h1>
            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Lakshmi A
              </span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-5">
              {['Full Stack Developer', 'Supply Chain', 'Aerospace', 'Manufacturing'].map((tag, i) => (
                <span
                  key={tag}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    i === 0
                      ? 'text-blue-300 bg-blue-500/10 border-blue-500/20'
                      : 'text-slate-400 bg-slate-800/50 border-slate-700/50'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
              3+ years building scalable, user-centric web applications in React, TypeScript, and NestJS —
              delivering measurable impact across enterprise supply chain, aerospace, and manufacturing platforms.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href={RESUME_PDF}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-colors text-sm"
              >
                <Download size={16} />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl border border-slate-700 transition-colors text-sm"
              >
                Get in touch
              </a>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="p-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 blur-2xl scale-110" />
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full border-2 border-slate-700 overflow-hidden bg-slate-800">
                <img
                  src="/profile.jpg"
                  alt="Venkata Adi Lakshmi A"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.innerHTML = `<div class="w-full h-full flex items-center justify-center"><span class="text-5xl sm:text-7xl font-bold text-slate-600 select-none">ADL</span></div>`
                    }
                  }}
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-slate-950" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-slate-600"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  )
}
