import { CheckCircle, XCircle } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'

const comparison = [
  { feature: 'AI-powered fraud detection', us: true },
  { feature: 'Real-time claim tracking', us: true },
  { feature: 'Mobile-first adjuster app', us: true },
  { feature: 'No-code workflow builder', us: true },
  { feature: 'Live analytics dashboards', us: true },
  { feature: 'Dedicated onboarding support', us: true },
  { feature: 'Open API & integrations', us: true },
  { feature: 'White-label options', us: true },
]

const differentiators = [
  {
    title: 'Built by Insurance Experts',
    description:
      'Our founding team spent 30+ combined years in insurance claims. Every feature reflects deep industry expertise, not just software thinking.',
  },
  {
    title: 'Fastest Time to Value',
    description:
      'Most teams are live within 5 business days. Our migration tools and dedicated onboarding team make switching seamless.',
  },
  {
    title: 'Customer-First Support',
    description:
      'You get a named customer success manager, not a ticket queue. We measure our success by your outcomes.',
  },
  {
    title: 'Continuous Innovation',
    description:
      'We ship new features every two weeks, driven by customer feedback. Our roadmap is public and you have a voice in it.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why InsureFlow"
          title="The clear choice for modern insurers"
          subtitle="We don't just match the competition — we outpace it. Here's what sets us apart."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Feature Comparison</h3>
            <div className="space-y-3">
              {comparison.map(({ feature, us }) => (
                <div
                  key={feature}
                  className="flex items-center justify-between py-2 border-b border-slate-200 last:border-0"
                >
                  <span className="text-sm text-slate-700">{feature}</span>
                  <div className="flex items-center gap-8">
                    <div className="flex items-center justify-center w-20">
                      {us ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-slate-300" />
                      )}
                    </div>
                    <div className="flex items-center justify-center w-20">
                      <XCircle className="w-5 h-5 text-slate-300" />
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-end gap-8 pt-2">
                <span className="text-xs font-semibold text-blue-600 w-20 text-center">InsureFlow</span>
                <span className="text-xs font-medium text-slate-400 w-20 text-center">Others</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center mb-3">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
