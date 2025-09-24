import { Button } from "@/components/ui/button"
import Image from "next/image"

export function MobileAppSection() {
  return (
    <section className="py-24 bg-card/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-balance">Track & Analyze Your Dives</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Our companion mobile app provides detailed dive analytics, logbook management, and social features to
                connect with the diving community.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Automatic dive log synchronization</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-muted-foreground">Advanced dive analytics and insights</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Share experiences with dive community</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button className="bg-primary hover:bg-primary/90">Download iOS App</Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                Download Android
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="flex space-x-4 justify-center">
              <div className="floating-animation">
                <Image
                  src="/mobile-app-interface-diving-logbook-dark-blue-them.jpg"
                  alt="Mobile app interface"
                  width={300}
                  height={600}
                  className="underwater-glow"
                />
              </div>
              <div className="floating-animation" style={{ animationDelay: "2s" }}>
                <Image
                  src="/dive-analytics-mobile-app-interface-underwater-dat.jpg"
                  alt="Dive analytics interface"
                  width={300}
                  height={600}
                  className="underwater-glow"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
