import HeroSection from '@/components/sections/HeroSection'
import TrustedCompanies from '@/components/sections/TrustedCompanies'
import FeaturesSection from '@/components/sections/FeaturesSection'
import DashboardPreview from '@/components/sections/DashboardPreview'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import PricingSection from '@/components/sections/PricingSection'
import CTASection from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedCompanies />
      <FeaturesSection />
      <DashboardPreview />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
    </>
  )
}
