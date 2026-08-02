import { MarketingHeader } from "@/features/marketing/components/MarketingHeader"
import { HeroSection } from "@/features/marketing/components/HeroSection"
import { HowItWorksSection } from "@/features/marketing/components/HowItWorksSection"
import { MarketingFooter } from "@/features/marketing/components/MarketingFooter"

export function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <MarketingHeader />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
      </main>
      <MarketingFooter />
    </div>
  )
}
