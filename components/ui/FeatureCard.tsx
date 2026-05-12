interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  accent?: string
}

export default function FeatureCard({
  icon,
  title,
  description,
  accent = 'blue',
}: FeatureCardProps) {
  const accentMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100',
    indigo: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100',
    emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100',
    violet: 'bg-violet-50 text-violet-600 group-hover:bg-violet-100',
    amber: 'bg-amber-50 text-amber-600 group-hover:bg-amber-100',
    cyan: 'bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100',
  }

  return (
    <div className="group p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
          accentMap[accent] ?? accentMap.blue
        }`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  )
}
