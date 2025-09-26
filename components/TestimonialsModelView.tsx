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

  // Mobile camera - closer for testimonials context
  const mobileCameraPosition = {
    alpha: 1.571,
    beta: 1.4, // Slightly tilted
    radius: 7.5
  }

  // Tablet camera position
  const tabletCameraPosition = {
    alpha: 1.571,
    beta: 1.5,
    radius: 8.5
  }

  const modelRotation = new Vector3(Math.PI/2, 0, Math.PI/2) // X=90°, Y=0°, Z=90°
  const modelPosition = Vector3.Zero()
  const modelScale = new Vector3(1.2, 1.2, 1.2) // Desktop scale
  const mobileModelScale = new Vector3(1.0, 1.0, 1.0) // Standard mobile scale
  const tabletModelScale = new Vector3(1.1, 1.1, 1.1) // Medium on tablet

  return (
    <BaseDiveproModel
      sectionId="testimonials"
      cameraPosition={cameraPosition}
      mobileCameraPosition={mobileCameraPosition}
      tabletCameraPosition={tabletCameraPosition}
      modelRotation={modelRotation}
      modelPosition={modelPosition}
      modelScale={modelScale}
      mobileModelScale={mobileModelScale}
      tabletModelScale={tabletModelScale}
      showDebug={false}
      enableMouseControls={true}
      disableInteractionOnMobile={true} // Disable interaction on mobile for testimonials section
      fitToView={true}
    />
  )
}