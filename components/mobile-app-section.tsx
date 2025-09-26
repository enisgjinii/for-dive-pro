'use client'

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useElementInView } from "./hooks/use-scroll-animation"
import { useEffect, useRef } from "react"

export function MobileAppSection() {
  const { isInView, setElement } = useElementInView()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sectionRef.current) {
      setElement(sectionRef.current)
    }
  }, [setElement])

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-blue-900/10 to-teal-900/20"></div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div 
            className={`space-y-6 lg:space-y-8 text-center lg:text-left transition-all duration-1000 ease-out ${
              isInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20'
            }`}
          >
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-white">Track & Analyze Your Dives</h2>
              <p className="text-base sm:text-lg lg:text-xl text-white/80 text-pretty max-w-2xl mx-auto lg:mx-0">
                Our companion mobile app provides detailed dive analytics, logbook management, and social features to
                connect with the diving community.
              </p>
            </div>

            <div className="space-y-4">
              {[
                'Automatic dive log synchronization',
                'Advanced dive analytics and insights', 
                'Share experiences with dive community'
              ].map((text, index) => (
                <div 
                  key={text}
                  className={`flex items-center space-x-3 transition-all duration-700 ease-out ${
                    isInView 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 -translate-x-10'
                  }`}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-white/70">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto">Download iOS App</Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent w-full sm:w-auto">
                Download Android
              </Button>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <div 
                className={`transition-all duration-1000 ease-out ${
                  isInView 
                    ? 'opacity-100 translate-x-0 rotate-0' 
                    : 'opacity-0 translate-x-20 rotate-12'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="relative group">
                  <Image
                    src="/mobile-app-interface-diving-logbook-dark-blue-them.jpg"
                    alt="Mobile app interface"
                    width={250}
                    height={500}
                    className="rounded-2xl sm:rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1 w-auto h-auto max-w-[200px] sm:max-w-[250px] lg:max-w-[300px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent rounded-2xl sm:rounded-3xl" />
                </div>
              </div>
              <div 
                className={`transition-all duration-1200 ease-out ${
                  isInView 
                    ? 'opacity-100 translate-x-0 rotate-0' 
                    : 'opacity-0 translate-x-32 -rotate-12'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                <div className="relative group">
                  <Image
                    src="/dive-analytics-mobile-app-interface-underwater-dat.jpg"
                    alt="Dive analytics interface"
                    width={250}
                    height={500}
                    className="rounded-2xl sm:rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-1 w-auto h-auto max-w-[200px] sm:max-w-[250px] lg:max-w-[300px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent rounded-2xl sm:rounded-3xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
