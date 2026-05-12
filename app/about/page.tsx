import type { Metadata } from 'next'
import AboutHero from '@/components/sections/AboutHero'
import MissionVision from '@/components/sections/MissionVision'
import StatsSection from '@/components/sections/StatsSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import TeamSection from '@/components/sections/TeamSection'
import TimelineSection from '@/components/sections/TimelineSection'
import CTASection from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'About Us — InsureFlow',
  description:
    'Learn about the team and mission behind InsureFlow, the AI-powered insurance claims management platform.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <StatsSection />
      <WhyChooseUs />
      <TeamSection />
      <TimelineSection />
      <CTASection />
    </>
  )
}
