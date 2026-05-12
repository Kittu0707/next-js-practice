import PricingCard from '@/components/ui/PricingCard'
import SectionHeading from '@/components/ui/SectionHeading'

const plans = [
  {
    name: 'Starter',
    price: '$29',
    description: 'Perfect for small brokerages and independent adjusters.',
    features: [
      'Up to 500 claims/month',
      '3 adjuster seats',
      'Basic claim tracking',
      'Standard reports',
      'Email support',
      '99.5% uptime SLA',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$79',
    description: 'For growing teams that need advanced automation.',
    features: [
      'Up to 5,000 claims/month',
      '20 adjuster seats',
      'AI fraud detection',
      'Advanced analytics',
      'API access',
      'Priority support (24/7)',
      '99.9% uptime SLA',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large carriers and multi-line insurers.',
    features: [
      'Unlimited claims',
      'Unlimited seats',
      'Custom AI models',
      'Dedicated infrastructure',
      'White-label options',
      'Dedicated CSM',
      '99.99% uptime SLA',
    ],
    cta: 'Book a Demo',
    popular: false,
  },
]

export default function PricingSection() {
  return (
    <section className="py-20 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          subtitle="No hidden fees. No lock-in contracts. Scale up or down as your business grows."
        />
        <div className="grid md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
        <p className="text-center text-sm text-slate-500 mt-10">
          All plans include a 14-day free trial. No credit card required.{' '}
          <a href="#" className="text-blue-600 hover:underline">
            Compare plans in detail →
          </a>
        </p>
      </div>
    </section>
  )
}
