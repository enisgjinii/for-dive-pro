"use client"

import { Vector3 } from '@babylonjs/core'
import { BaseDiveproModel } from './BaseDiveproModel'

export function FeaturesModelView() {
  // Camera position from left side
  const cameraPosition = {
    alpha: 4.712, // 270° (left side)
    beta: 1.571, // 90° (level)
    radius: 10.0
  }

  // Mobile camera - closer and better angle for features showcase
  const mobileCameraPosition = {
    alpha: 4.712,
    beta: 1.4, // Slightly tilted for better view
    radius: 7.0
  }

  // Tablet camera position
  const tabletCameraPosition = {
    alpha: 4.712,
    beta: 1.5,
    radius: 8.5
  }

  const modelRotation = new Vector3(Math.PI/2, 0, Math.PI/2) // X=90°, Y=0°, Z=90°
  const modelPosition = Vector3.Zero()
  const modelScale = new Vector3(1.2, 1.2, 1.2) // Desktop scale
  const mobileModelScale = new Vector3(0.9, 0.9, 0.9) // Smaller on mobile for features view
  const tabletModelScale = new Vector3(1.05, 1.05, 1.05) // Medium on tablet

  return (
    <BaseDiveproModel
      sectionId="features"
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
      disableInteractionOnMobile={false} // Keep interactions enabled for features
      fitToView={true}
    />
  )
}