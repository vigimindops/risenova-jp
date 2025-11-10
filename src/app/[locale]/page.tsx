import { setRequestLocale } from 'next-intl/server'
import { HeroSection } from '@/components/sections/HeroSection'
import { GrippedTitleSection } from '@/components/sections/GrippedTitleSection'
import { GrippedFeaturesSection } from '@/components/sections/GrippedFeaturesSection'
import { SystemFeaturesSection } from '@/components/sections/SystemFeaturesSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { CTASection } from '@/components/sections/CTASection'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <>
      <HeroSection />
      <GrippedTitleSection />
      <GrippedFeaturesSection />
      <SystemFeaturesSection />
      <ServicesSection />
      <FeaturesSection />
      <StatsSection />
      <CTASection />
    </>
  )
}

