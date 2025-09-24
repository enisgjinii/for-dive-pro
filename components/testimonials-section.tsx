import Image from "next/image"

export function TestimonialsSection() {
  const testimonials = [
    {
      image: "/professional-diver-underwater-portrait-scuba-gear.jpg",
      quote: "The precision and reliability of this dive computer saved my life during a technical cave dive.",
      author: "Sarah Chen, Technical Dive Instructor",
    },
    {
      image: "/marine-biologist-underwater-research-diving-equipm.jpg",
      quote: "Essential tool for our marine research expeditions. The data accuracy is unmatched.",
      author: "Dr. Marcus Rodriguez, Marine Biologist",
    },
    {
      image: "/commercial-diver-professional-underwater-welding.jpg",
      quote: "After 20 years of commercial diving, this is the most advanced computer I've used.",
      author: "James Thompson, Commercial Diver",
    },
    {
      image: "/underwater-photographer-diving-with-camera-equipme.jpg",
      quote: "Perfect companion for underwater photography expeditions. Never lets me down.",
      author: "Elena Vasquez, Underwater Photographer",
    },
    {
      image: "/dive-master-instructor-teaching-students-underwate.jpg",
      quote: "I recommend this to all my students. The safety features are industry-leading.",
      author: "Captain Mike Foster, Dive Master",
    },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">
            Real Stories from Divers Who Saw the Difference
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Trusted by professionals across every diving discipline, from recreational to the most extreme technical
            dives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-lg">
                <Image
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.author}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground italic text-pretty">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="text-sm font-medium">{testimonial.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
