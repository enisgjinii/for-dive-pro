'use client'

import { DiveproMaskCanvas } from './DiveproMaskCanvas'
import { useElementInView } from './hooks/use-scroll-animation'
import { useEffect, useRef } from 'react'

export function HeroSection() {
  const { isInView, setElement } = useElementInView()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sectionRef.current) {
      setElement(sectionRef.current)
    }
  }, [setElement])
  return (
    <section ref={sectionRef} data-section="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/DivePRO.jpg)',
        }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="container mx-auto px-4 sm:px-6 pt-16 sm:pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div 
            className={`space-y-4 sm:space-y-6 text-center lg:text-left transition-all duration-1000 ease-out ${
              isInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20'
            }`}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight">
              Dive Smarter. Sea Better. Stay Safer.
            </h1>
            <p className="text-base sm:text-lg text-white/80 max-w-lg mx-auto lg:mx-0">
              Your vitals, dive data & insights seamlessly projected, without breaking your flow.
              <br className="hidden sm:block" />
              <span className="block sm:inline"> Always visible. Never in your way.</span>
            </p>
          </div>

          <div 
            className={`relative flex items-center justify-center min-h-[300px] sm:min-h-[400px] mt-8 lg:mt-0 transition-all duration-1000 ease-out ${
              isInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-20'
            }`}
          >
            {/* 3D Model Canvas */}
            <div className="w-full max-w-sm sm:max-w-lg lg:max-w-2xl h-[300px] sm:h-[400px] rounded-xl overflow-hidden">
              <DiveproMaskCanvas />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
