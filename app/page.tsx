import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { MobileAppSection } from "@/components/mobile-app-section"
import { Footer } from "@/components/footer"
import { DepthScrollBar } from "@/components/depth-scroll-bar"
import { DepthSection, DepthTransition } from "@/components/depth-section"
import { ScrollingDiveModel } from "@/components/scrolling-dive-model"

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      
      {/* Scrolling 3D Model */}
      <ScrollingDiveModel />
      
      {/* Depth-aware sections */}
      <DepthSection depthLevel={0}>
        <HeroSection />
      </DepthSection>

      <DepthTransition fromDepth={0} toDepth={1} />

      <DepthSection depthLevel={1}>
        <FeaturesSection />
      </DepthSection>

      <DepthTransition fromDepth={1} toDepth={2} />

      <DepthSection depthLevel={2}>
        <TestimonialsSection />
      </DepthSection>

      <DepthTransition fromDepth={2} toDepth={3} />

      <DepthSection depthLevel={3}>
        <MobileAppSection />
      </DepthSection>

      <DepthTransition fromDepth={3} toDepth={4} />

      <DepthSection depthLevel={4}>
        <Footer />
      </DepthSection>

      {/* Fixed depth scroll bar */}
      <DepthScrollBar />
    </main>
  )
}
