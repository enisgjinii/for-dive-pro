'use client'

import { useEffect, useState } from 'react'
import { DiveproMaskCanvas } from './DiveproMaskCanvas'

export function ScrollingDiveModel() {
  const [isMounted, setIsMounted] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    setIsMounted(true)
    
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isMounted) {
    return null
  }

  // Calculate position based on scroll
  // Initial position: right side of screen
  // As user scrolls down, move further to the right
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  const scrollProgress = Math.min(scrollY / maxScroll, 1)
  
  // Start at 75% from left (right side), move to 120% (off-screen right)
  const leftPosition = 75 + (scrollProgress * 45) // 75% to 120%
  
  return (
    <div
      className="fixed z-40 pointer-events-none transition-all duration-100 ease-out"
      style={{ 
        left: `${leftPosition}%`, 
        top: '50%', 
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div style={{ width: '320px', height: '320px' }}>
        <DiveproMaskCanvas />
      </div>
    </div>
  )
}