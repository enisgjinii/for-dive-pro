'use client'

import { useEffect, useState, useCallback } from 'react'

export interface UseDepthScrollOptions {
  totalDepths?: number
  smoothScrollDuration?: number
  snapToDepth?: boolean
  snapThreshold?: number
}

export function useDepthScroll({
  totalDepths = 5,
  smoothScrollDuration = 800,
  snapToDepth = false,
  snapThreshold = 0.1
}: UseDepthScrollOptions = {}) {
  const [currentDepth, setCurrentDepth] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)

  const scrollToDepth = useCallback((targetDepth: number) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const targetScroll = (targetDepth / (totalDepths - 1)) * docHeight
    
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    })
  }, [totalDepths])

  const scrollToNextDepth = useCallback(() => {
    if (currentDepth < totalDepths - 1) {
      scrollToDepth(currentDepth + 1)
    }
  }, [currentDepth, totalDepths, scrollToDepth])

  const scrollToPrevDepth = useCallback(() => {
    if (currentDepth > 0) {
      scrollToDepth(currentDepth - 1)
    }
  }, [currentDepth, scrollToDepth])

  useEffect(() => {
    let scrollTimer: NodeJS.Timeout
    let snapTimer: NodeJS.Timeout

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0
      
      setScrollProgress(scrollPercent)
      
      // Calculate current depth with smooth interpolation
      const rawDepthFloat = scrollPercent * (totalDepths - 1)
      const depthIndex = Math.floor(rawDepthFloat)
      const clampedIndex = Math.min(Math.max(depthIndex, 0), totalDepths - 1)
      
      setCurrentDepth(clampedIndex)
    }

    const handleScrollStart = () => {
      setIsScrolling(true)
      clearTimeout(snapTimer)
    }

    const handleScrollEnd = () => {
      setIsScrolling(false)
      
      // Snap to nearest depth if enabled
      if (snapToDepth) {
        const scrollTop = window.scrollY
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0
        const rawDepthFloat = scrollPercent * (totalDepths - 1)
        const nearestDepth = Math.round(rawDepthFloat)
        const distanceToNearest = Math.abs(rawDepthFloat - nearestDepth)
        
        if (distanceToNearest < snapThreshold) {
          snapTimer = setTimeout(() => {
            scrollToDepth(nearestDepth)
          }, 100)
        }
      }
    }

    const throttledScroll = () => {
      handleScrollStart()
      clearTimeout(scrollTimer)
      scrollTimer = setTimeout(handleScrollEnd, 150)
      handleScroll()
    }

    // Handle keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        scrollToNextDepth()
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        scrollToPrevDepth()
      } else if (e.key === 'Home') {
        e.preventDefault()
        scrollToDepth(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        scrollToDepth(totalDepths - 1)
      }
    }

    // Handle mouse wheel with smooth scrolling
    const handleWheel = (e: WheelEvent) => {
      // Only apply custom behavior if not already scrolling
      if (!isScrolling && Math.abs(e.deltaY) > 50) {
        e.preventDefault()
        if (e.deltaY > 0) {
          scrollToNextDepth()
        } else {
          scrollToPrevDepth()
        }
      }
    }

    window.addEventListener('scroll', throttledScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    // Uncomment the line below if you want wheel-based depth navigation
    // window.addEventListener('wheel', handleWheel, { passive: false })
    
    // Initial call
    handleScroll()

    return () => {
      window.removeEventListener('scroll', throttledScroll)
      window.removeEventListener('keydown', handleKeyDown)
      // window.removeEventListener('wheel', handleWheel)
      clearTimeout(scrollTimer)
      clearTimeout(snapTimer)
    }
  }, [totalDepths, snapToDepth, snapThreshold, scrollToDepth, scrollToNextDepth, scrollToPrevDepth, isScrolling])

  return {
    currentDepth,
    scrollProgress,
    isScrolling,
    scrollToDepth,
    scrollToNextDepth,
    scrollToPrevDepth,
    totalDepths
  }
}