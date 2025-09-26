"use client"

import { Vector3 } from '@babylonjs/core'
import { BaseDiveproModel } from './BaseDiveproModel'

export function HeroModelView() {
  // Default camera position and model transformations (same as original)
  const cameraPosition = {
    alpha: 3.167, // 181.5°
    beta: 1.502, // 86.0°
    radius: 12.468
  }

  const modelRotation = new Vector3(Math.PI/2, 0, Math.PI/2) // X=90°, Y=0°, Z=90°
  const modelPosition = Vector3.Zero()
  const modelScale = new Vector3(1.2, 1.2, 1.2) // Slightly smaller for better framing

  return (
    <BaseDiveproModel
      sectionId="hero"
      cameraPosition={cameraPosition}
      modelRotation={modelRotation}
      modelPosition={modelPosition}
      modelScale={modelScale}
      showDebug={true}
      enableMouseControls={true}
      fitToView={true} // Enable auto-fitting
    />
  )
}