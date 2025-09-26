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
    <section 
      ref={sectionRef} 
      data-section="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Simple overlay - no duplicate background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-20 items-center min-h-screen lg:min-h-0">
          {/* Text Content - Responsive */}
          <div 
            className={`space-y-6 sm:space-y-8 text-center lg:text-left transition-all duration-1000 ease-out ${
              isInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20'
            }`}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
              <span className="block">Dive Smarter.</span>
              <span className="block text-cyan-400">Sea Better.</span>
              <span className="block">Stay Safer.</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Your vitals, dive data & insights seamlessly projected, without breaking your flow.
              <span className="block mt-2 text-cyan-400/90 font-medium">
                Always visible. Never in your way.
              </span>
            </p>
            
            {/* Simplified CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg transition-colors duration-200">
                Explore Features
              </button>
              <button className="px-8 py-4 border-2 border-white/30 hover:border-white/60 text-white font-semibold rounded-lg transition-colors duration-200 hover:bg-white/10">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Simplified 3D Model Section */}
          <div 
            className={`relative flex items-center justify-center min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] transition-opacity duration-500 ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Simple 3D Model Canvas */}
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl h-[400px] sm:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden">
              <DiveproMaskCanvas />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
