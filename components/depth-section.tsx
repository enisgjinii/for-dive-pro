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
        // Remove the background gradient to make sections fully transparent
        backgroundColor: 'transparent',
        transform: `translateY(${parallaxOffset}px)`
      }}
    >
      {/* Remove all depth-specific background effects to ensure transparency */}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Depth indicator overlay */}
      <div className="absolute bottom-8 left-8 text-white/60 text-sm font-mono">
        <div>Depth: {currentLevel.depth}</div>
        {/* Fix the error by using the correct property 'id' instead of 'name' */}
        <div className="text-xs opacity-75">{currentLevel.id}</div>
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
      {/* Remove background gradient to maintain transparency */}
      

    </div>
  )
}