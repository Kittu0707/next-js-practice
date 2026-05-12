import { Target, Eye } from 'lucide-react'

export default function MissionVision() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="group p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-100 hover:shadow-2xl hover:shadow-blue-200 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-blue-100 leading-relaxed">
              To eliminate the friction in insurance claims processing by delivering AI-powered
              tools that empower adjusters, protect policyholders, and help carriers operate at
              peak efficiency. We believe every claim deserves a fast, fair, and transparent
              resolution.
            </p>
          </div>

          <div className="group p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">
              A world where insurance claims are resolved in hours, not weeks — where policyholders
              receive updates in real time, adjusters are freed from administrative work, and
              carriers have the data they need to make smarter risk decisions. We&apos;re building
              that future, one claim at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
