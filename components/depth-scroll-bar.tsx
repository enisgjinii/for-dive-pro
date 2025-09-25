'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface DepthLevel {
  id: string
  depth: number
  bgColor: string
}

const DEPTH_LEVELS: DepthLevel[] = [
  { id: 'surface', depth: 0, bgColor: 'from-sky-300 to-blue-400' },
  { id: 'shallow', depth: 15, bgColor: 'from-blue-400 to-blue-600' },
  { id: 'medium', depth: 40, bgColor: 'from-blue-600 to-blue-800' },
  { id: 'deep', depth: 100, bgColor: 'from-blue-800 to-blue-900' },
  { id: 'abyss', depth: 200, bgColor: 'from-blue-950 to-slate-900' }
]

interface DepthScrollBarProps {
  className?: string
}

export function DepthScrollBar({ className }: DepthScrollBarProps) {
  const [currentDepth, setCurrentDepth] = useState(0)
  const [currentRealDepth, setCurrentRealDepth] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0
      
      // Map scroll percentage to depth levels (0-4)
      const depthIndex = Math.floor(scrollPercent * DEPTH_LEVELS.length)
      const clampedIndex = Math.min(Math.max(depthIndex, 0), DEPTH_LEVELS.length - 1)
      
      // Calculate real-time depth based on scroll position
      const maxDepth = 200
      const realDepth = Math.round(scrollPercent * maxDepth)
      
      setCurrentDepth(clampedIndex)
      setCurrentRealDepth(realDepth)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToDepth = (index: number) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const targetScroll = (index / (DEPTH_LEVELS.length - 1)) * docHeight
    
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    })
  }

  return (
    <div className={cn(
      "fixed right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-50",
      "hidden md:block", // Hide on mobile devices
      className
    )}>
      {/* Vertical line */}
      <div className="relative h-60 sm:h-80 w-px bg-white/30">
        {/* Depth markers */}
        {DEPTH_LEVELS.map((level, index) => (
          <button
            key={level.id}
            onClick={() => scrollToDepth(index)}
            className="absolute right-2 flex items-center group"
            style={{
              top: `${(index / (DEPTH_LEVELS.length - 1)) * 100}%`,
              transform: 'translateY(-50%)'
            }}
          >
            <div 
              className={cn(
                "w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300",
                currentDepth === index ? "bg-cyan-400 scale-150" : "bg-white/50"
              )}
            />
            <span className={cn(
              "ml-2 sm:ml-3 text-xs sm:text-sm font-mono transition-all duration-300 whitespace-nowrap",
              currentDepth === index ? "text-cyan-400 font-bold" : "text-white/70"
            )}>
              {level.depth}m
            </span>
          </button>
        ))}
      </div>

      {/* Current depth display */}
      <div className="mt-3 sm:mt-4 text-center">
        <div className="text-base sm:text-lg font-mono font-bold text-cyan-400">
          {currentRealDepth}m
        </div>
      </div>
    </div>
  )
}

export { DEPTH_LEVELS }
export type { DepthLevel }