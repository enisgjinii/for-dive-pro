import Image from "next/image"

export function UnderwaterScene() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/underwater-scene-with-divers-exploring-coral-reef-.jpg"
          alt="Underwater diving scene"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-6xl font-bold text-balance">Trusted by Professional Divers Worldwide</h2>
          <p className="text-xl text-muted-foreground text-pretty">
            From technical cave diving to deep-sea exploration, our dive computers have been the trusted companion for
            thousands of underwater adventures.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">150m+</div>
              <div className="text-muted-foreground">Maximum Depth Rating</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-accent">50,000+</div>
              <div className="text-muted-foreground">Dives Logged</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">99.9%</div>
              <div className="text-muted-foreground">Reliability Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
