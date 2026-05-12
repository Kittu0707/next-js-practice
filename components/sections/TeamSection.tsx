import { Linkedin, Twitter } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'

const team = [
  {
    name: 'Alex Morgan',
    role: 'CEO & Co-Founder',
    bio: 'Former VP of Claims at Progressive. 15 years in P&C insurance before founding InsureFlow to fix the industry from within.',
    initials: 'AM',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Jennifer Wu',
    role: 'CTO & Co-Founder',
    bio: 'Ex-Google and Stripe engineering leader. Built systems handling millions of financial transactions before bringing that rigor to insurance.',
    initials: 'JW',
    color: 'from-violet-500 to-purple-600',
  },
  {
    name: 'Carlos Mendez',
    role: 'Chief Product Officer',
    bio: 'Product lead behind multiple InsurTech exits. Passionate about designing software that real adjusters actually enjoy using.',
    initials: 'CM',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Rachel Kim',
    role: 'Head of AI & Data',
    bio: 'PhD in Machine Learning from Stanford. Leads our AI models for fraud detection, claim prediction, and intelligent routing.',
    initials: 'RK',
    color: 'from-pink-500 to-rose-600',
  },
  {
    name: 'Thomas Bell',
    role: 'VP of Sales',
    bio: 'Built sales teams at Salesforce and ServiceNow. Brings enterprise SaaS discipline to a market hungry for modern solutions.',
    initials: 'TB',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Nadia Osei',
    role: 'VP of Customer Success',
    bio: 'Former claims operations manager who knows exactly what customers need — because she\'s been in their shoes for a decade.',
    initials: 'NO',
    color: 'from-cyan-500 to-sky-600',
  },
  {
    name: 'Daniel Park',
    role: 'Head of Engineering',
    bio: 'Full-stack architect with a focus on distributed systems and real-time data. Keeps InsureFlow fast, reliable, and secure at scale.',
    initials: 'DP',
    color: 'from-slate-600 to-slate-800',
  },
  {
    name: 'Sofia Rossi',
    role: 'Head of Design',
    bio: 'Former fintech designer who believes enterprise software should be as delightful to use as consumer apps. Leads our design system.',
    initials: 'SR',
    color: 'from-fuchsia-500 to-pink-600',
  },
]

export default function TeamSection() {
  return (
    <section className="py-20 bg-slate-50" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title="The people behind InsureFlow"
          subtitle="A diverse team of insurance professionals and technology builders united by one mission: making claims faster and fairer."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group text-center"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-xl font-bold mx-auto mb-4 shadow-md group-hover:scale-105 transition-transform`}
              >
                {member.initials}
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-0.5">{member.name}</h3>
              <p className="text-xs text-blue-600 font-semibold mb-3">{member.role}</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{member.bio}</p>
              <div className="flex items-center justify-center gap-2">
                <a
                  href="#"
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center text-slate-400 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#"
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center text-slate-400 transition-colors"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
