import {
  ClipboardList,
  ShieldCheck,
  Brain,
  Zap,
  LayoutGrid,
  BarChart3,
} from 'lucide-react'
import FeatureCard from '@/components/ui/FeatureCard'
import SectionHeading from '@/components/ui/SectionHeading'

const features = [
  {
    icon: <ClipboardList className="w-6 h-6" />,
    title: 'Claim Tracking',
    description:
      'Real-time visibility into every claim from submission to resolution. Track status, milestones, and communication in one unified view.',
    accent: 'blue',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Secure Data',
    description:
      'Enterprise-grade security with end-to-end encryption, SOC 2 compliance, and role-based access control to keep sensitive data protected.',
    accent: 'emerald',
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: 'AI Analytics',
    description:
      'Predictive models surface fraud patterns, estimate claim costs, and recommend priority actions — all powered by machine learning.',
    accent: 'violet',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Fast Processing',
    description:
      'Automated triage and intelligent routing cut average claim resolution time from weeks to days, improving customer satisfaction scores.',
    accent: 'amber',
  },
  {
    icon: <LayoutGrid className="w-6 h-6" />,
    title: 'Multi-Insurance Support',
    description:
      'Manage auto, health, property, life, and specialty lines from a single platform with customizable workflows per insurance type.',
    accent: 'cyan',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Advanced Reporting',
    description:
      'Drag-and-drop report builder with 80+ templates. Schedule automated exports and share live dashboards with stakeholders.',
    accent: 'indigo',
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-slate-50 dot-pattern-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Platform Features"
          title="Everything you need to run modern insurance"
          subtitle="A complete suite of tools designed for claims teams, underwriters, and insurance executives to work faster and smarter."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
