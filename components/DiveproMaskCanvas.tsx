"use client"

import { useState, useRef, useEffect } from 'react'
import { Scene, Engine, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, SceneLoader } from '@babylonjs/core'
import { OBJFileLoader } from '@babylonjs/loaders/OBJ'
import '@babylonjs/loaders/OBJ'

// Define CameraData interface
interface CameraData {
  position: number[];
  rotation: number[];
  zoom: number;
  target: number[];
}

function SceneComponent({ setCameraData, setIsLoading, onCameraUpdate }: { 
  setCameraData: (data: CameraData) => void, 
  setIsLoading: (loading: boolean) => void,
  onCameraUpdate?: (camera: any) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine | null>(null)
  const sceneRef = useRef<Scene | null>(null)
  const cameraRef = useRef<any>(null)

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
      7.939, // alpha (rotation around Y axis)
      0.010, // beta (rotation around X axis)
      760.132, // radius (zoom/distance)
      new Vector3(67.306, 147.122, 4.014),
      scene
    )
    
    // Attach camera controls
    camera.attachControl(canvasRef.current, true)
    camera.setTarget(new Vector3(67.306, 147.122, 4.014))
    
    // Store camera reference
    cameraRef.current = camera
    
    // Pass camera reference to parent
    if (onCameraUpdate) {
      onCameraUpdate(camera)
    }
    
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
          0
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
  }, [])

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
}

export function DiveproMaskCanvas() {
  const [cameraData, setCameraData] = useState<CameraData>({
    position: [66.662, 907.216, 11.587],
    rotation: [7.939, 0.010, 0.000],
    zoom: 760.132,
    target: [67.306, 147.122, 4.014]
  })
  const [isLoading, setIsLoading] = useState(true)
  const [showControls, setShowControls] = useState(false)
  const cameraRef = useRef<any>(null)
  
  const updateCamera = (newData: Partial<CameraData>) => {
    if (!cameraRef.current) return
    
    const camera = cameraRef.current
    const updatedData = { ...cameraData, ...newData }
    
    if (newData.rotation) {
      camera.alpha = newData.rotation[0]
      camera.beta = newData.rotation[1]
    }
    if (newData.zoom) {
      camera.radius = newData.zoom
    }
    if (newData.target) {
      camera.setTarget(new Vector3(newData.target[0], newData.target[1], newData.target[2]))
    }
    
    setCameraData(updatedData)
  }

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
        <SceneComponent 
          setCameraData={setCameraData} 
          setIsLoading={setIsLoading}
          onCameraUpdate={(camera) => { cameraRef.current = camera }}
        />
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
              Loading 3D Model
            </div>
          </div>
        )}
      </div>
      <div style={{
        position: 'absolute',
        top: 8,
        right: 8,
        background: 'rgba(0,0,0,0.9)',
        color: '#fff',
        padding: '12px',
        borderRadius: 8,
        fontSize: 11,
        zIndex: 10,
        maxWidth: '280px',
        fontFamily: 'monospace'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ fontWeight: 'bold' }}>Camera Controls</div>
          <button
            onClick={() => setShowControls(!showControls)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: 'none',
              borderRadius: 3,
              padding: '2px 6px',
              cursor: 'pointer',
              fontSize: 9
            }}
          >
            {showControls ? 'Hide' : 'Edit'}
          </button>
        </div>
        
        {!showControls ? (
          <div>
            <div>Pos: [{cameraData.position?.map(v => (v || 0).toFixed(2)).join(', ')}]</div>
            <div>Rot: [{cameraData.rotation?.map(v => (v || 0).toFixed(2)).join(', ')}]</div>
            <div>Zoom: {(cameraData.zoom || 0).toFixed(2)}</div>
            <div>Target: [{cameraData.target?.map(v => (v || 0).toFixed(2)).join(', ')}]</div>
            <div style={{ marginTop: '8px', fontWeight: 'bold' }}>Model Rotation:</div>
            <div>x: {(modelRotation[0] || 0).toFixed(2)}</div>
            <div>y: {(modelRotation[1] || 0).toFixed(2)}</div>
            <div>z: {(modelRotation[2] || 0).toFixed(2)}</div>
          </div>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            <div style={{ marginBottom: '8px' }}>
              <div style={{ fontSize: 10, marginBottom: '4px' }}>Rotation (Alpha, Beta):</div>
              <div style={{ display: 'flex', gap: '4px' }}>
                <input
                  type="number"
                  step="0.01"
                  value={cameraData.rotation[0].toFixed(2)}
                  onChange={(e) => updateCamera({ rotation: [parseFloat(e.target.value), cameraData.rotation[1], 0] })}
                  style={{
                    width: '60px',
                    padding: '2px',
                    fontSize: '9px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    borderRadius: '2px'
                  }}
                />
                <input
                  type="number"
                  step="0.01"
                  value={cameraData.rotation[1].toFixed(2)}
                  onChange={(e) => updateCamera({ rotation: [cameraData.rotation[0], parseFloat(e.target.value), 0] })}
                  style={{
                    width: '60px',
                    padding: '2px',
                    fontSize: '9px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    borderRadius: '2px'
                  }}
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '8px' }}>
              <div style={{ fontSize: 10, marginBottom: '4px' }}>Zoom:</div>
              <input
                type="number"
                step="1"
                value={cameraData.zoom.toFixed(2)}
                onChange={(e) => updateCamera({ zoom: parseFloat(e.target.value) })}
                style={{
                  width: '100px',
                  padding: '2px',
                  fontSize: '9px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: 'white',
                  borderRadius: '2px'
                }}
              />
            </div>
            
            <div style={{ marginBottom: '8px' }}>
              <div style={{ fontSize: 10, marginBottom: '4px' }}>Target (X, Y, Z):</div>
              <div style={{ display: 'flex', gap: '2px', flexWrap: 'wrap' }}>
                <input
                  type="number"
                  step="0.1"
                  value={cameraData.target[0].toFixed(2)}
                  onChange={(e) => updateCamera({ target: [parseFloat(e.target.value), cameraData.target[1], cameraData.target[2]] })}
                  style={{
                    width: '50px',
                    padding: '2px',
                    fontSize: '9px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    borderRadius: '2px'
                  }}
                />
                <input
                  type="number"
                  step="0.1"
                  value={cameraData.target[1].toFixed(2)}
                  onChange={(e) => updateCamera({ target: [cameraData.target[0], parseFloat(e.target.value), cameraData.target[2]] })}
                  style={{
                    width: '50px',
                    padding: '2px',
                    fontSize: '9px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    borderRadius: '2px'
                  }}
                />
                <input
                  type="number"
                  step="0.1"
                  value={cameraData.target[2].toFixed(2)}
                  onChange={(e) => updateCamera({ target: [cameraData.target[0], cameraData.target[1], parseFloat(e.target.value)] })}
                  style={{
                    width: '50px',
                    padding: '2px',
                    fontSize: '9px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    borderRadius: '2px'
                  }}
                />
              </div>
            </div>
          </div>
        )}
        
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
            fontSize: 10,
            width: '100%'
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
