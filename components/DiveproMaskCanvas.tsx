"use client"

import { useState, useRef, useEffect } from 'react'
import { Scene, Engine, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, SceneLoader } from '@babylonjs/core'
import { OBJFileLoader } from '@babylonjs/loaders/OBJ'
import '@babylonjs/loaders/OBJ'

type CameraData = {
  position: [number, number, number]
  rotation: [number, number, number]
  zoom: number
  target: [number, number, number]
}

function SceneComponent({ setCameraData, setIsLoading }: { setCameraData: (data: CameraData) => void, setIsLoading: (loading: boolean) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine | null>(null)
  const sceneRef = useRef<Scene | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    // Create engine
    const engine = new Engine(canvasRef.current, true)
    engineRef.current = engine

    // Create scene
    const scene = new Scene(engine)
    sceneRef.current = scene

    // Create camera with default position
    const camera = new ArcRotateCamera(
      'camera',
      4.73, // alpha (rotation around Y axis)
      3.13, // beta (rotation around X axis)
      9.88, // radius (zoom/distance)
      Vector3.Zero(),
      scene
    )
    
    // Attach camera controls
    camera.attachControl(canvasRef.current, true)
    camera.setTarget(Vector3.Zero())
    
    // Create light
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene)
    light.intensity = 0.7

    // Load the OBJ model
    SceneLoader.ImportMeshAsync('', '/models/', 'Divepro_Mask.obj', scene).then((result) => {
      if (result.meshes.length > 0) {
        const mask = result.meshes[0]
        mask.scaling = new Vector3(2, -2, 2)
        mask.position = Vector3.Zero()
      }
      setIsLoading(false) // Model loaded successfully
    }).catch((error) => {
      console.error('Error loading OBJ model:', error)
      // Create a fallback sphere if model fails to load
      const sphere = MeshBuilder.CreateSphere('sphere', { diameter: 2 }, scene)
      sphere.position = Vector3.Zero()
      setIsLoading(false) // Fallback model created
    })

    // Camera tracking
    const updateCameraData = () => {
      setCameraData({
        position: [camera.position.x, camera.position.y, camera.position.z],
        rotation: [
          camera.alpha || 0,
          camera.beta || 0,
          camera.gamma || 0
        ],
        zoom: camera.radius || 5,
        target: [camera.target.x, camera.target.y, camera.target.z]
      })
    }

    scene.registerBeforeRender(updateCameraData)

    // Start render loop
    engine.runRenderLoop(() => {
      scene.render()
    })

    // Handle resize
    const handleResize = () => {
      engine.resize()
    }
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      engine.dispose()
    }
  }, [setCameraData])

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
}

export function DiveproMaskCanvas() {
  const [cameraData, setCameraData] = useState<CameraData>({
    position: [0.00, -9.88, -0.10],
    rotation: [4.73, 3.13, 0.00],
    zoom: 9.88,
    target: [0.00, 0.00, 0.00]
  })
  const [isLoading, setIsLoading] = useState(true)

  const copyToClipboard = () => {
    const data = `Camera Data:
Position: [${cameraData.position?.map(v => (v || 0).toFixed(3)).join(', ')}]
Rotation: [${cameraData.rotation?.map(v => (v || 0).toFixed(3)).join(', ')}]
Zoom: ${(cameraData.zoom || 0).toFixed(3)}
Target: [${cameraData.target?.map(v => (v || 0).toFixed(3)).join(', ')}]`
    navigator.clipboard.writeText(data)
  }

  const modelRotation: [number, number, number] = [
    cameraData.rotation[0] || 0,
    -(cameraData.rotation[1] || 0),
    -(cameraData.rotation[2] || 0)
  ]

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div style={{ width: '100%', height: '100%' }}>
        <SceneComponent setCameraData={setCameraData} setIsLoading={setIsLoading} />
        {isLoading && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '4px solid rgba(255, 255, 255, 0.3)',
              borderTop: '4px solid #007bff',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              transformOrigin: 'center'
            }} />
            <div style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)'
            }}>
              Loading 3D Model...
            </div>
          </div>
        )}
      </div>
      <div style={{
        position: 'absolute',
        top: 8,
        right: 8,
        background: 'rgba(0,0,0,0.8)',
        color: '#fff',
        padding: '12px',
        borderRadius: 8,
        fontSize: 11,
        zIndex: 10,
        maxWidth: '250px',
        fontFamily: 'monospace'
      }}>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Camera Data:</div>
        <div>Pos: [{cameraData.position?.map(v => (v || 0).toFixed(2)).join(', ')}]</div>
        <div>Rot: [{cameraData.rotation?.map(v => (v || 0).toFixed(2)).join(', ')}]</div>
        <div>Zoom: {(cameraData.zoom || 0).toFixed(2)}</div>
        <div>Target: [{cameraData.target?.map(v => (v || 0).toFixed(2)).join(', ')}]</div>
        <div style={{ marginTop: '8px', fontWeight: 'bold' }}>Model Rotation:</div>
        <div>x: {(modelRotation[0] || 0).toFixed(2)}</div>
        <div>y: {(modelRotation[1] || 0).toFixed(2)}</div>
        <div>z: {(modelRotation[2] || 0).toFixed(2)}</div>
        <button
          onClick={copyToClipboard}
          style={{
            marginTop: '8px',
            padding: '4px 8px',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            fontSize: 10
          }}
        >
          Copy Data
        </button>
        <div style={{ marginTop: '4px', fontSize: 9, color: '#ccc' }}>
          Left drag: Rotate | Right drag: Pan | Scroll: Zoom
        </div>
      </div>
    </div>
  )
}
