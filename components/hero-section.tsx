'use client'

import { HeroModelView } from './HeroModelView'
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
      {/* Remove the overlay to make the section fully transparent */}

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
            {/* Removed the paragraph and buttons as requested */}
          </div>

          {/* Simplified 3D Model Section */}
          <div 
            className={`relative flex items-center justify-center min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] transition-all duration-700 ease-out ${
              isInView ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-95'
            }`}
          >
            {/* Simple 3D Model Canvas */}
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl h-[400px] sm:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden">
              <HeroModelView />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}