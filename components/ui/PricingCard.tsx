import Link from 'next/link'
import { CheckCircle, Zap } from 'lucide-react'

interface PricingCardProps {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  cta: string
  popular?: boolean
}

export default function PricingCard({
  name,
  price,
  period = '/month',
  description,
  features,
  cta,
  popular = false,
}: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 ${
        popular
          ? 'bg-blue-600 text-white shadow-2xl shadow-blue-200 scale-105'
          : 'bg-white border border-slate-200 hover:border-blue-200 hover:shadow-lg'
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-400 text-slate-900 text-xs font-bold rounded-full shadow-md">
            <Zap className="w-3 h-3" />
            Most Popular
          </div>
        </div>
      )}

      <div className="mb-6">
        <h3 className={`text-lg font-bold mb-1 ${popular ? 'text-white' : 'text-slate-900'}`}>
          {name}
        </h3>
        <p className={`text-sm mb-4 ${popular ? 'text-blue-100' : 'text-slate-500'}`}>
          {description}
        </p>
        <div className="flex items-end gap-1">
          <span className={`text-4xl font-bold ${popular ? 'text-white' : 'text-slate-900'}`}>
            {price}
          </span>
          {price !== 'Custom' && (
            <span className={`text-sm mb-1.5 ${popular ? 'text-blue-100' : 'text-slate-500'}`}>
              {period}
            </span>
          )}
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <CheckCircle
              className={`w-4 h-4 mt-0.5 shrink-0 ${popular ? 'text-blue-200' : 'text-blue-600'}`}
            />
            <span className={`text-sm ${popular ? 'text-blue-50' : 'text-slate-600'}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href="#"
        className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
          popular
            ? 'bg-white text-blue-600 hover:bg-blue-50'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {cta}
      </Link>
    </div>
  )
}
