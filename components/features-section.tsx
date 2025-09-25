import { Card, CardContent } from "@/components/ui/card"

export function FeaturesSection() {
  const features = [
    {
      title: "Advanced Algorithms",
      description: "Proprietary decompression algorithms ensure safe ascent profiles for every dive.",
      icon: "🧮",
    },
    {
      title: "Wireless Connectivity",
      description: "Seamlessly sync dive data with our mobile app and cloud platform.",
      icon: "📡",
    },
    {
      title: "Extended Battery Life",
      description: "Up to 50 hours of continuous diving with our advanced power management.",
      icon: "🔋",
    },
    {
      title: "Professional Grade",
      description: "Built to withstand extreme conditions and trusted by dive professionals worldwide.",
      icon: "⚡",
    },
  ]

  return (
    <section data-section="features" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Space for animated 3D model (hidden on mobile) */}
          <div className="relative min-h-[300px] lg:min-h-[400px] hidden lg:flex items-center justify-center">
            <div className="text-center text-white/30">
              <div className="text-lg font-mono mb-2">3D Model arrives here</div>
              <div className="text-sm">via scroll animation</div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="text-center lg:text-left space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-white">Engineered for the Deep</h2>
              <p className="text-base sm:text-lg lg:text-xl text-white/70 text-pretty max-w-2xl mx-auto lg:mx-0">
                Every component designed with precision to deliver unmatched performance in the most demanding underwater
                environments.
              </p>
            </div>

            {/* Feature cards - responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <CardContent className="p-4 sm:p-6 space-y-3">
                    <div className="text-xl sm:text-2xl">{feature.icon}</div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">{feature.title}</h3>
                    <p className="text-white/60 text-sm sm:text-base">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
