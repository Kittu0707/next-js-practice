import { Shield } from 'lucide-react'

export default function AboutHero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 overflow-hidden pt-16">
      <div className="absolute inset-0 dot-pattern" />
      <div className="absolute -top-40 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
          <Shield className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-blue-300 text-xs font-medium">Our Story</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
          We&apos;re building the future of{' '}
          <span className="gradient-text">insurance technology</span>
        </h1>
        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
          InsureFlow was founded in 2019 by insurance veterans and technologists who believed the
          industry deserved better tools. Today we serve 500+ companies processing over 50,000
          claims monthly.
        </p>
      </div>
    </section>
  )
}
