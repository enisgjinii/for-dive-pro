"use client"

import { Vector3 } from '@babylonjs/core'
import { BaseDiveproModel } from './BaseDiveproModel'

export function HeroModelView() {
  // Default camera position and model transformations
  const cameraPosition = {
    alpha: 3.167, // 181.5°
    beta: 1.502, // 86.0°
    radius: 12.468
  }

  // Mobile-optimized camera position - closer and slightly different angle for better visibility
  const mobileCameraPosition = {
    alpha: 3.167,
    beta: 1.3, // Slightly lower angle
    radius: 8.0 // Closer to model
  }

  // Tablet camera position - middle ground
  const tabletCameraPosition = {
    alpha: 3.167,
    beta: 1.4,
    radius: 10.0
  }

  const modelRotation = new Vector3(Math.PI/2, 0, Math.PI/2) // X=90°, Y=0°, Z=90°
  const modelPosition = Vector3.Zero()
  const modelScale = new Vector3(1.2, 1.2, 1.2) // Desktop scale
  const mobileModelScale = new Vector3(1.0, 1.0, 1.0) // Smaller on mobile
  const tabletModelScale = new Vector3(1.1, 1.1, 1.1) // Medium on tablet

  return (
    <BaseDiveproModel
      sectionId="hero"
      cameraPosition={cameraPosition}
      mobileCameraPosition={mobileCameraPosition}
      tabletCameraPosition={tabletCameraPosition}
      modelRotation={modelRotation}
      modelPosition={modelPosition}
      modelScale={modelScale}
      mobileModelScale={mobileModelScale}
      tabletModelScale={tabletModelScale}
      showDebug={true}
      enableMouseControls={true}
      fitToView={true}
    />
  )
}