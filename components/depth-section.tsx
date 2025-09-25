'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { DEPTH_LEVELS, type DepthLevel } from './depth-scroll-bar'

interface DepthSectionProps {
  children: React.ReactNode
  depthLevel: number
  className?: string
  enableParallax?: boolean
  parallaxSpeed?: number
}

export function DepthSection({ 
  children, 
  depthLevel, 
  className,
  enableParallax = true,
  parallaxSpeed = 0.5
}: DepthSectionProps) {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  
  const currentLevel = DEPTH_LEVELS[depthLevel] || DEPTH_LEVELS[0]

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById(`depth-section-${depthLevel}`)
    if (section) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [depthLevel])

  const parallaxOffset = enableParallax ? scrollY * parallaxSpeed : 0

  return (
    <section
      id={`depth-section-${depthLevel}`}
      className={cn(
        "min-h-screen relative overflow-hidden transition-all duration-1000 ease-out",
        isVisible ? "opacity-100" : "opacity-90",
        className
      )}
      style={{
        background: `linear-gradient(180deg, ${currentLevel.bgColor.replace('from-', '').replace('to-', ', ')})`,
        transform: `translateY(${parallaxOffset}px)`
      }}
    >
      {/* Depth-specific background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Sunlight rays for surface and shallow water */}
        {depthLevel <= 1 && (
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-yellow-200/20 to-transparent transform rotate-12 blur-sm animate-pulse" />
            <div className="absolute top-0 right-1/3 w-24 h-full bg-gradient-to-b from-yellow-100/15 to-transparent transform -rotate-8 blur-sm animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        )}

        {/* Particle effects for deeper waters */}
        {depthLevel >= 2 && (
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-blue-300/40 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
            <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-cyan-200/60 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }} />
            <div className="absolute top-1/2 left-1/5 w-1.5 h-1.5 bg-blue-200/30 rounded-full animate-bounce" style={{ animationDelay: '2s' }} />
          </div>
        )}

        {/* Bioluminescent effects for deep waters */}
        {depthLevel >= 3 && (
          <div className="absolute inset-0">
            <div className="absolute top-1/3 right-1/5 w-8 h-8 bg-cyan-400/20 rounded-full blur-md animate-pulse depth-glow" />
            <div className="absolute bottom-1/4 left-1/6 w-6 h-6 bg-blue-300/25 rounded-full blur-lg animate-pulse depth-glow" style={{ animationDelay: '2s' }} />
            <div className="absolute top-2/3 right-1/3 w-4 h-4 bg-teal-300/30 rounded-full blur-sm animate-pulse depth-glow" style={{ animationDelay: '3s' }} />
            <div className="absolute top-1/6 left-1/4 w-3 h-3 bg-emerald-300/25 rounded-full blur-sm depth-particle" style={{ animationDelay: '4s' }} />
            <div className="absolute bottom-1/3 right-1/6 w-2 h-2 bg-cyan-200/30 rounded-full blur-sm depth-particle" style={{ animationDelay: '5s' }} />
          </div>
        )}

        {/* Gradient overlay for depth effect */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${currentLevel.color}20 0%, transparent 70%)`
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Depth indicator overlay */}
      <div className="absolute bottom-8 left-8 text-white/60 text-sm font-mono">
        <div>Depth: {currentLevel.depth}</div>
        <div className="text-xs opacity-75">{currentLevel.name}</div>
      </div>
    </section>
  )
}

interface DepthTransitionProps {
  fromDepth: number
  toDepth: number
  className?: string
}

export function DepthTransition({ fromDepth, toDepth, className }: DepthTransitionProps) {
  const fromLevel = DEPTH_LEVELS[fromDepth] || DEPTH_LEVELS[0]
  const toLevel = DEPTH_LEVELS[toDepth] || DEPTH_LEVELS[0]

  return (
    <div className={cn("h-32 relative overflow-hidden", className)}>
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${fromLevel.bgColor.replace('from-', '').replace('to-', ', ')}) 0%, ${toLevel.bgColor.replace('from-', '').replace('to-', ', ')}) 100%)`
        }}
      />
      
      {/* Transition particles */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex space-x-4 opacity-40">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  )
}