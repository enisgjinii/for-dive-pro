import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { MobileAppSection } from "@/components/mobile-app-section"
import { Footer } from "@/components/footer"
import { DepthScrollBar } from "@/components/depth-scroll-bar"
import { DepthSection, DepthTransition } from "@/components/depth-section"

export default function Home() {
  return (
    <main className="relative">
      {/* Fixed background image that stays in place with a slight dark overlay */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: 'url(/images/DivePRO.jpg)',
          backgroundAttachment: 'fixed',
        }}
      />
      {/* Add a slight dark overlay to make the image darker */}
      <div className="fixed inset-0 bg-black/80 z-0"></div>
      
      <Navigation />
      
      {/* Content sections with relative positioning */}
      <div className="relative z-10">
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
      </div>

      {/* Fixed depth scroll bar */}
      <DepthScrollBar />
    </main>
  )
}