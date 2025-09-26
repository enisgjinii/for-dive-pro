'use client'

import { DiveproMaskCanvas } from './DiveproMaskCanvas'
import { useElementInView } from './hooks/use-scroll-animation'

export function FeaturesSection() {
  const { isInView, setElement } = useElementInView()
  
  return (
    <section data-section="features" className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Simple gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-800/70 to-indigo-900/80"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={setElement}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Simplified diving mask */}
          <div className={`relative min-h-[500px] lg:min-h-[600px] flex items-center justify-center transition-opacity duration-500 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}>
            {/* Main mask container */}
            <div className="relative w-full max-w-lg h-[500px] lg:h-[600px] rounded-2xl overflow-hidden">
              <DiveproMaskCanvas />
              
              {/* Simple orange accent */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-orange-500/20 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>

          {/* Right side - Content matching the first image style */}
          <div className={`space-y-8 lg:space-y-12 text-center lg:text-right transition-all duration-1000 ease-out ${
            isInView 
              ? 'opacity-100 translate-x-0' 
              : 'opacity-0 translate-x-20'
          }`}>
            <div className="space-y-6">
              <h2 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-tight drop-shadow-2xl transition-all duration-1200 ease-out ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}>
                <span className="block">REAL-TIME</span>
                <span className="block text-orange-400 font-medium">VITALS</span>
                <span className="block">MONITORING</span>
              </h2>
              
              <p className={`text-lg sm:text-xl lg:text-2xl text-white/90 leading-relaxed drop-shadow-lg transition-all duration-1000 ease-out delay-300 ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}>
                Vitals, dive data, and alerts discreetly projected. Always visible, never in your way.
              </p>
            </div>
            
            {/* Simplified vitals display */}
            <div className={`grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 lg:ml-auto transition-opacity duration-500 ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}>
              <div className="bg-black/30 rounded-lg p-4 border border-orange-400/30">
                <div className="text-xs text-orange-400 font-mono mb-1">HEART RATE</div>
                <div className="text-2xl text-white font-bold">72 BPM</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-cyan-400/30">
                <div className="text-xs text-cyan-400 font-mono mb-1">O₂ SAT</div>
                <div className="text-2xl text-white font-bold">98%</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-blue-400/30">
                <div className="text-xs text-blue-400 font-mono mb-1">PRESSURE</div>
                <div className="text-2xl text-white font-bold">1.2 ATM</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-green-400/30">
                <div className="text-xs text-green-400 font-mono mb-1">AIR</div>
                <div className="text-2xl text-white font-bold">180 BAR</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}