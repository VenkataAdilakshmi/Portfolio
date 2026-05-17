interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 text-center">
      <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold tracking-widest uppercase text-cyan-400 bg-cyan-400/10 rounded-full border border-cyan-400/20">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 mb-4">{title}</h2>
      {subtitle && (
        <p className="text-slate-400 max-w-xl mx-auto">{subtitle}</p>
      )}
    </div>
  )
}
