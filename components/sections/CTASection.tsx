import Link from 'next/link'
import { ArrowRight, Shield } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 border border-white/20 mb-6 mx-auto">
          <Shield className="w-8 h-8 text-white" />
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 tracking-tight">
          Start Managing Claims Smarter
        </h2>
        <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join over 500 insurance companies that have modernized their operations with InsureFlow.
          Set up in under an hour — no IT department required.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg group"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl border border-white/25 transition-colors"
          >
            Book a Demo
          </Link>
        </div>

        <p className="text-blue-200 text-sm mt-6">
          Free 14-day trial · No credit card · Cancel anytime
        </p>
      </div>
    </section>
  )
}
