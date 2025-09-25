'use client'

import { useEffect, useState } from 'react'
import { DiveproMaskCanvas } from './DiveproMaskCanvas'

export function ScrollingDiveModel() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  return (
    <div
      className="fixed z-40 pointer-events-none"
      style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
    >
      <div style={{ width: '320px', height: '320px' }}>
        <DiveproMaskCanvas />
      </div>
    </div>
  )
}