"use client"

import { useState, Suspense } from 'react'
import { Canvas, useLoader } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { OBJLoader } from 'three-stdlib'
import * as THREE from 'three'

type DiveproMaskModelProps = {
  rotation: [number, number, number]
}
function DiveproMaskModel({ rotation }: DiveproMaskModelProps) {
  const obj = useLoader(OBJLoader, '/models/Divepro_Mask.obj')
  return <primitive object={obj} scale={[2, -2, 2]} rotation={rotation} />
}

export function DiveproMaskCanvas() {
  const [rotation, setRotation] = useState<[number, number, number]>([1.57, 0.00, -3.14])
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} style={{ width: '100%', height: '100%' }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          <DiveproMaskModel rotation={rotation} />
        </Suspense>
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          onChange={(event) => {
            if (event?.target?.object) {
              const camera = event.target.object as THREE.Camera
              // Apply camera rotation to model (invert Y and Z for proper orientation)
              const modelRotation: [number, number, number] = [
                camera.rotation.x,
                -camera.rotation.y,
                -camera.rotation.z
              ]
              setRotation(modelRotation)
            }
          }}
        />
      </Canvas>
      <div style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 12px', borderRadius: 8, fontSize: 12, zIndex: 10 }}>
        <span>Model Rotation:</span><br />
        x: {rotation[0].toFixed(2)}<br />
        y: {rotation[1].toFixed(2)}<br />
        z: {rotation[2].toFixed(2)}
      </div>
    </div>
  )
}
