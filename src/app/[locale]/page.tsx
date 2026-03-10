import { setRequestLocale } from 'next-intl/server'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/landing/HeroSection'
import { FeaturesSection } from '@/components/landing/FeaturesSection'
import { HowItWorksSection } from '@/components/landing/HowItWorksSection'
import { CreatorShowcase } from '@/components/landing/CreatorShowcase'
import { CTASection } from '@/components/landing/CTASection'
import { MarqueeStrip } from '@/components/landing/MarqueeStrip'
import { StorefrontPreview } from '@/components/landing/StorefrontPreview'
import { FAQSection } from '@/components/landing/FAQSection'

export default async function LandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MarqueeStrip />
        <FeaturesSection />
        <HowItWorksSection />
        <StorefrontPreview />
        <CreatorShowcase />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
