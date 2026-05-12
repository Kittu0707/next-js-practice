import TestimonialCard from '@/components/ui/TestimonialCard'
import SectionHeading from '@/components/ui/SectionHeading'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'VP of Claims',
    company: 'AllState Partners',
    content:
      "InsureFlow completely transformed our claims department. We cut average resolution time from 14 days to under 3. The AI fraud detection alone has saved us hundreds of thousands in fraudulent payouts.",
    rating: 5,
    initials: 'SM',
    avatarColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
  },
  {
    name: 'James Rodriguez',
    role: 'Chief Operations Officer',
    company: 'NationWide Solutions',
    content:
      "The dashboard gives our leadership team instant visibility into everything. Before InsureFlow, getting a weekly report took 2 days. Now it's live and always accurate.",
    rating: 5,
    initials: 'JR',
    avatarColor: 'bg-gradient-to-br from-emerald-500 to-teal-600',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Digital',
    company: 'MetLife Direct',
    content:
      "Integration was seamless. We were live in under a week. The support team is world-class and the product itself just works. Our adjusters actually love using it — rare for enterprise software.",
    rating: 5,
    initials: 'PS',
    avatarColor: 'bg-gradient-to-br from-violet-500 to-purple-600',
  },
  {
    name: 'David Thompson',
    role: 'Senior Claims Adjuster',
    company: 'Travelers Group',
    content:
      "I process 40% more claims per day using InsureFlow compared to our old system. The automated document parsing is incredibly accurate and the mobile app keeps me productive on the go.",
    rating: 5,
    initials: 'DT',
    avatarColor: 'bg-gradient-to-br from-amber-500 to-orange-600',
  },
  {
    name: 'Linda Chen',
    role: 'Risk Manager',
    company: 'Progressive Shield',
    content:
      "The analytics capabilities are best-in-class. We can slice data by region, adjuster, claim type — and the trend predictions have helped us proactively staff for seasonal spikes.",
    rating: 5,
    initials: 'LC',
    avatarColor: 'bg-gradient-to-br from-pink-500 to-rose-600',
  },
  {
    name: 'Michael Hart',
    role: 'IT Director',
    company: 'AIG Regional',
    content:
      "Security was our biggest concern moving to cloud. InsureFlow's SOC 2 Type II certification, data encryption, and granular permission controls gave us the confidence to make the switch.",
    rating: 5,
    initials: 'MH',
    avatarColor: 'bg-gradient-to-br from-cyan-500 to-sky-600',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Trusted by insurance professionals"
          subtitle="Thousands of claims teams rely on InsureFlow every day to deliver faster, smarter resolutions."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
