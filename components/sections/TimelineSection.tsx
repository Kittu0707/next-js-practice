import SectionHeading from '@/components/ui/SectionHeading'

const timeline = [
  {
    year: '2019',
    title: 'Founded',
    description:
      'Alex Morgan and Jennifer Wu quit their jobs to build the insurance platform they always wished existed. First office: a co-working space in San Francisco.',
    color: 'bg-blue-600',
  },
  {
    year: '2020',
    title: 'Seed Round & First Customers',
    description:
      'Raised $3.2M seed round. Onboarded first 10 paying customers and processed our first 1,000 claims. Product-market fit confirmed.',
    color: 'bg-indigo-600',
  },
  {
    year: '2021',
    title: 'AI Launch & Series A',
    description:
      'Launched AI fraud detection and automated claim triage. Raised $18M Series A led by Sequoia Capital. Grew team to 45 people.',
    color: 'bg-violet-600',
  },
  {
    year: '2022',
    title: 'Enterprise & Expansion',
    description:
      'Signed first Fortune 500 insurance carrier. Expanded to UK and Canada. Crossed 100 enterprise customers and 10M claims processed.',
    color: 'bg-emerald-600',
  },
  {
    year: '2023',
    title: 'Series B & Platform Expansion',
    description:
      'Raised $55M Series B. Launched mobile app for adjusters, open API, and integration marketplace with 50+ partners.',
    color: 'bg-amber-600',
  },
  {
    year: '2024–Now',
    title: 'Industry Leader',
    description:
      'Recognized as the #1 InsurTech platform by G2. 500+ companies. 50K+ claims/month. Building the next generation of AI claims intelligence.',
    color: 'bg-blue-600',
  },
]

export default function TimelineSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Journey"
          title="From startup to industry leader"
          subtitle="Six years of building, learning, and growing alongside the customers who trusted us early."
        />

        <div className="relative">
          <div className="absolute left-[18px] sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-0.5 bg-slate-200" />

          <div className="space-y-10">
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`relative flex items-start gap-6 sm:gap-0 ${
                  index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                <div className="relative z-10 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-1">
                  <div
                    className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center shadow-md shrink-0`}
                  >
                    <span className="text-white text-xs font-bold leading-none">
                      {item.year.slice(-2)}
                    </span>
                  </div>
                </div>

                <div
                  className={`pl-4 sm:pl-0 sm:w-[calc(50%-2.5rem)] ${
                    index % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:ml-auto'
                  }`}
                >
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                    {item.year}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
