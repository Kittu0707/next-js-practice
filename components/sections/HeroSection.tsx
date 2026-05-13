import Link from 'next/link'
import { ArrowRight, Play, CheckCircle, Zap } from 'lucide-react'
import DashboardMockup from '@/components/ui/DashboardMockup'
import HeroGridBackground from '@/components/ui/HeroGridBackground'

const trustBadges = ['No credit card required', 'Free 14-day trial', 'SOC 2 Certified']

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#06091e] overflow-hidden pt-16">
      <HeroGridBackground />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full mb-6">
              <Zap className="w-3.5 h-3.5 text-blue-300" />
              <span className="text-white/90 text-xs font-medium">
                AI-Powered Insurance Management Platform
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
              Smarter Claims,{' '}
              <span className="text-blue-300">Faster Resolutions</span>
            </h1>

            <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
              Streamline your insurance operations with AI-driven claim management, real-time
              analytics, and automated workflows. Reduce processing time by up to 80%.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="#"
                className="relative inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-xl overflow-hidden group hover:shadow-lg hover:shadow-blue-500/30 transition-shadow duration-300"
              >
                <span className="absolute inset-0 bg-blue-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 flex items-center gap-2">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/8 hover:bg-white/12 text-white font-semibold rounded-xl border border-white/20 hover:border-white/30 transition-all"
              >
                <Play className="w-4 h-4 text-white/80" />
                Watch Demo
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-1.5 text-white/65 text-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  {badge}
                </div>
              ))}
            </div>
          </div>

          <div className="opacity-0 animate-focus-in [animation-delay:400ms] lg:pl-4 lg:-translate-y-10">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
