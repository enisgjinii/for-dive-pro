"use client"

import { Vector3 } from '@babylonjs/core'
import { BaseDiveproModel } from './BaseDiveproModel'

export function TestimonialsModelView() {
  // Camera position from right side
  const cameraPosition = {
    alpha: 1.571, // 90° (right side)
    beta: 1.571, // 90° (level)
    radius: 10.0
  }

  const modelRotation = new Vector3(Math.PI/2, 0, Math.PI/2) // X=90°, Y=0°, Z=90°
  const modelPosition = Vector3.Zero()
  const modelScale = new Vector3(1.2, 1.2, 1.2) // Slightly smaller for better framing

  return (
    <BaseDiveproModel
      sectionId="testimonials"
      cameraPosition={cameraPosition}
      modelRotation={modelRotation}
      modelPosition={modelPosition}
      modelScale={modelScale}
      showDebug={false}
      enableMouseControls={true}
      fitToView={true} // Enable auto-fitting
    />
  )
}