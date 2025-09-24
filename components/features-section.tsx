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
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">Engineered for the Deep</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every component designed with precision to deliver unmatched performance in the most demanding underwater
            environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-300"
            >
              <CardContent className="p-6 space-y-4">
                <div className="text-4xl">{feature.icon}</div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
