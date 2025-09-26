'use client'

import { TestimonialsModelView } from './TestimonialsModelView'
import { useElementInView } from './hooks/use-scroll-animation'

export function TestimonialsSection() {
  const { isInView, setElement } = useElementInView()
  
  return (
    <section className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Remove the dark overlay to make the section fully transparent */}
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={setElement}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Content matching the second image style */}
          <div className={`space-y-8 lg:space-y-12 text-center lg:text-left transition-all duration-1000 ease-out ${
            isInView 
              ? 'opacity-100 translate-x-0' 
              : 'opacity-0 -translate-x-20'
          }`}>
            <div className="space-y-6">
              <h2 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-tight drop-shadow-2xl transition-all duration-1200 ease-out ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}>
                <span className="block">AUGMENTED</span>
                <span className="block">REALITY</span>
                <span className="block text-gray-400 font-medium">DISPLAY</span>
              </h2>
              
              <p className={`text-lg sm:text-xl lg:text-2xl text-white/90 leading-relaxed drop-shadow-lg max-w-2xl transition-all duration-1000 ease-out delay-300 ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}>
                The only dive computer built to show your heart rate, oxygen saturation & much more in real-time.
              </p>
            </div>
            
            {/* Simplified AR features */}
            <div className={`space-y-4 max-w-lg transition-all duration-700 ease-out ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}>
              <div className="flex items-center space-x-4 p-4 bg-black/20 rounded-lg border border-gray-400/20">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-white font-medium">Real-time biometric monitoring</span>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-black/20 rounded-lg border border-gray-400/20">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                <span className="text-white font-medium">Augmented reality overlay</span>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-black/20 rounded-lg border border-gray-400/20">
                <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                <span className="text-white font-medium">Hands-free operation</span>
              </div>
            </div>
          </div>

          {/* Right side - Simplified AR diving mask */}
          <div className={`relative min-h-[500px] lg:min-h-[600px] flex items-center justify-center transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-95'
          }`}>
            {/* Main AR mask container */}
            <div className="relative w-full max-w-lg h-[500px] lg:h-[600px] rounded-2xl overflow-hidden">
              <TestimonialsModelView />
              
              {/* Simple AR interface overlays */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Top left - System status */}
                <div className="absolute top-6 left-6 bg-black/40 rounded-lg px-3 py-2 border border-gray-400/30">
                  <div className="text-xs text-gray-400 font-mono mb-1">AR STATUS</div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div className="text-sm text-white font-semibold">ACTIVE</div>
                  </div>
                </div>
                
                {/* Bottom right - Data display */}
                <div className="absolute bottom-6 right-6">
                  <div className="bg-black/40 rounded-lg px-3 py-2 border border-gray-400/30">
                    <div className="text-xs text-gray-400 font-mono mb-1">VIEW MODE</div>
                    <div className="text-sm text-white font-semibold">AR ENHANCED</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}