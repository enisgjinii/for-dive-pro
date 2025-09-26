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
    <section ref={sectionRef} className="min-h-screen py-16 sm:py-24 relative overflow-hidden flex items-center justify-center">
      {/* Simple gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/50 via-blue-800/40 to-teal-900/60"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div 
            className={`space-y-8 lg:space-y-12 text-center lg:text-left transition-all duration-1000 ease-out ${
              isInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20'
            }`}
          >
            <div className="space-y-6">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-tight drop-shadow-2xl">
                <span className="block">Track & Analyze</span>
                <span className="block text-cyan-400 font-medium">Your Dives</span>
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-white/90 text-pretty max-w-2xl mx-auto lg:mx-0 leading-relaxed drop-shadow-lg">
                Our companion mobile app provides detailed dive analytics, logbook management, and social features to
                connect with the diving community.
              </p>
            </div>

            <div className={`space-y-4 transition-opacity duration-500 ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}>
              {[
                'Automatic dive log synchronization',
                'Advanced dive analytics and insights',
                'Share experiences with dive community'
              ].map((feature, index) => (
                <div 
                  key={feature}
                  className="flex items-center space-x-3 p-3 bg-black/20 rounded-lg border border-white/10"
                >
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button className="bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200 w-full sm:w-auto">
                Download iOS App
              </Button>
              <Button variant="outline" className="border-2 border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200 hover:bg-white/10 w-full sm:w-auto">
                Download Android
              </Button>
            </div>
          </div>

          <div className="relative mt-12 lg:mt-0">
            {/* Mobile mockup showcase */}
            <div className="relative flex justify-center items-center">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-radial from-cyan-400/20 via-blue-500/10 to-transparent rounded-full blur-3xl scale-150"></div>
              
              <div className="relative flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center">
                {/* First phone */}
                <div 
                  className={`relative transition-all duration-1000 ease-out ${
                    isInView 
                      ? 'opacity-100 translate-x-0 rotate-0' 
                      : 'opacity-0 translate-x-20 rotate-12'
                  }`}
                  style={{ transitionDelay: '200ms' }}
                >
                  <div className="relative group">
                    {/* Phone frame glow */}
                    <div className="absolute -inset-2 bg-gradient-to-b from-cyan-400/30 to-blue-500/30 rounded-3xl blur-lg"></div>
                    
                    <div className="relative bg-black/90 p-2 rounded-3xl shadow-2xl">
                      <Image
                        src="/mobile-app-interface-diving-logbook-dark-blue-them.jpg"
                        alt="Mobile app interface"
                        width={280}
                        height={560}
                        className="rounded-2xl transition-transform duration-500 group-hover:scale-105 w-auto h-auto max-w-[200px] sm:max-w-[220px] lg:max-w-[280px]"
                      />
                      
                      {/* Screen overlay effects */}
                      <div className="absolute inset-2 bg-gradient-to-t from-cyan-500/10 to-transparent rounded-2xl pointer-events-none" />
                      <div className="absolute top-4 left-4 w-8 h-2 bg-white/20 rounded-full" />
                      <div className="absolute top-4 right-4 flex space-x-1">
                        <div className="w-1 h-1 bg-white/60 rounded-full"></div>
                        <div className="w-1 h-1 bg-white/60 rounded-full"></div>
                        <div className="w-1 h-1 bg-white/60 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Second phone */}
                <div 
                  className={`relative -mt-8 sm:mt-12 transition-all duration-1200 ease-out ${
                    isInView 
                      ? 'opacity-100 translate-x-0 rotate-0' 
                      : 'opacity-0 translate-x-32 -rotate-12'
                  }`}
                  style={{ transitionDelay: '400ms' }}
                >
                  <div className="relative group">
                    {/* Phone frame glow */}
                    <div className="absolute -inset-2 bg-gradient-to-b from-blue-400/30 to-teal-500/30 rounded-3xl blur-lg"></div>
                    
                    <div className="relative bg-black/90 p-2 rounded-3xl shadow-2xl">
                      <Image
                        src="/dive-analytics-mobile-app-interface-underwater-dat.jpg"
                        alt="Dive analytics interface"
                        width={280}
                        height={560}
                        className="rounded-2xl transition-transform duration-500 group-hover:scale-105 w-auto h-auto max-w-[200px] sm:max-w-[220px] lg:max-w-[280px]"
                      />
                      
                      {/* Screen overlay effects */}
                      <div className="absolute inset-2 bg-gradient-to-t from-blue-500/10 to-transparent rounded-2xl pointer-events-none" />
                      <div className="absolute top-4 left-4 w-8 h-2 bg-white/20 rounded-full" />
                      <div className="absolute top-4 right-4 flex space-x-1">
                        <div className="w-1 h-1 bg-white/60 rounded-full"></div>
                        <div className="w-1 h-1 bg-white/60 rounded-full"></div>
                        <div className="w-1 h-1 bg-white/60 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating data points around phones */}
              <div className="absolute top-1/4 left-1/4 opacity-70">
                <div className="bg-cyan-400/20 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-cyan-400 font-mono border border-cyan-400/30">
                  SYNC: 100%
                </div>
              </div>
              <div className="absolute bottom-1/3 right-1/4 opacity-70">
                <div className="bg-blue-400/20 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-blue-400 font-mono border border-blue-400/30">
                  DIVES: 47
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
