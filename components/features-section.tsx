'use client'

import { DiveproMaskCanvas } from './DiveproMaskCanvas'
import { useElementInView } from './hooks/use-scroll-animation'

export function FeaturesSection() {
  const { isInView, setElement } = useElementInView()
  return (
    <section data-section="features" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Ocean background with animated waves */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-800/60 to-blue-900/80">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent animate-pulse"></div>
          <div className="absolute top-1/4 left-0 w-full h-32 bg-gradient-to-r from-transparent via-blue-300/10 to-transparent animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-1/4 left-0 w-full h-24 bg-gradient-to-r from-transparent via-blue-500/15 to-transparent animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10" ref={setElement}>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - 3D Model */}
          <div className={`relative min-h-[400px] lg:min-h-[500px] flex items-center justify-center transition-all duration-1000 ease-out ${
            isInView 
              ? 'opacity-100 translate-x-0 scale-100' 
              : 'opacity-0 -translate-x-20 scale-95'
          }`}>
            <div className="w-full max-w-lg h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-2xl">
              <DiveproMaskCanvas />
            </div>
          </div>

          {/* Right side - Content */}
          <div className={`space-y-6 lg:space-y-8 transition-all duration-1000 ease-out ${
            isInView 
              ? 'opacity-100 translate-x-0' 
              : 'opacity-0 translate-x-20'
          }`}>
            <div className="text-center lg:text-left space-y-4">
              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-white drop-shadow-lg transition-all duration-1200 ease-out ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}>
                REAL-TIME VITALS MONITORING
              </h2>
              <p className={`text-base sm:text-lg lg:text-xl text-white/80 text-pretty max-w-2xl mx-auto lg:mx-0 drop-shadow-md transition-all duration-1000 ease-out delay-300 ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}>
                Vitals, dive data, and alerts discreetly projected. Always visible, never in your way.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}