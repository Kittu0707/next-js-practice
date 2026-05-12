const stats = [
  { value: '50K+', label: 'Claims Processed Monthly', description: 'Across all insurance lines' },
  { value: '500+', label: 'Companies Worldwide', description: 'From independent adjusters to top carriers' },
  { value: '99.9%', label: 'Platform Uptime', description: 'Enterprise-grade reliability' },
  { value: '4.9/5', label: 'Customer Rating', description: 'Based on 2,000+ reviews' },
]

export default function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl sm:text-5xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-blue-100 font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-blue-200/70 text-xs">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
