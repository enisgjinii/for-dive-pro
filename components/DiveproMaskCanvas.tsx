"use client"

import { useState, useRef, useEffect } from 'react'
import { Scene, Engine, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, SceneLoader, AbstractMesh } from '@babylonjs/core'
import '@babylonjs/loaders/glTF'
import { fitMeshToView } from '@/lib/fitToView'

interface DebugInfo {
  camera: {
    alpha: number
    beta: number
    radius: number
    position: Vector3
    target: Vector3
  }
  model: {
    position: Vector3
    rotation: Vector3
    scaling: Vector3
  }
}

function SceneComponent({ setIsLoading, setDebugInfo }: {
  setIsLoading: (loading: boolean) => void
  setDebugInfo: (info: DebugInfo) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine | null>(null)
  const sceneRef = useRef<Scene | null>(null)
  const maskRef = useRef<AbstractMesh | null>(null)
  const cameraRef = useRef<ArcRotateCamera | null>(null)
  const lastSizeRef = useRef<{ w: number; h: number } | null>(null)
  const resizeTimerRef = useRef<number | null>(null)
  const interactingRef = useRef(false)

  useEffect(() => {
    if (!canvasRef.current) return

    // Create engine with performance optimizations
    const engine = new Engine(canvasRef.current, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      antialias: true,
      adaptToDeviceRatio: true
    })
    engineRef.current = engine

    // Create scene
    const scene = new Scene(engine)
    sceneRef.current = scene

    // Optimize scene
    scene.blockMaterialDirtyMechanism = true
    scene.useConstantAnimationDeltaTime = true

    // Create camera with adjusted position for better framing
    const camera = new ArcRotateCamera(
      'camera',
      3.167, // alpha (rotation around Y axis) - 181.5°
      1.502, // beta (rotation around X axis) - 86.0°
      12.468, // radius (zoom/distance)
      Vector3.Zero(), // target at origin where the mask is positioned
      scene
    )
    cameraRef.current = camera

    // Attach camera controls with better UX settings
    camera.attachControl(canvasRef.current, true)
    camera.setTarget(Vector3.Zero()) // Target the center where mask is positioned
    
    // Configure camera behavior for better UX
    camera.lowerRadiusLimit = 5;    // Minimum zoom distance
    camera.upperRadiusLimit = 100;  // Maximum zoom distance
    camera.wheelDeltaPercentage = 0.01; // Smooth zooming
    camera.pinchDeltaPercentage = 0.01; // Smooth pinch zooming on touch devices

    // Add camera change listeners for debug updates
    scene.onBeforeRenderObservable.add(() => {
      // Update debug info on each frame for real-time updates
      if (maskRef.current) {
        setDebugInfo({
          camera: {
            alpha: camera.alpha,
            beta: camera.beta,
            radius: camera.radius,
            position: camera.position.clone(),
            target: camera.getTarget()
          },
          model: {
            position: maskRef.current.position.clone(),
            rotation: maskRef.current.rotation.clone(),
            scaling: maskRef.current.scaling.clone()
          }
        })
      }
    })

    // Create light
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene)
    light.intensity = 0.7

    // Optimize rendering
    scene.freezeActiveMeshes()
    scene.autoClear = false // Improve performance by not clearing the color buffer

    // Load the GLB model
    SceneLoader.ImportMeshAsync('', '/models/', '3D_Model.glb', scene).then((result) => {
      if (result.meshes.length > 0) {
        const mask = result.meshes[0]
        maskRef.current = mask
        
        // Adjust scaling and rotation to match the desired orientation (slightly smaller)
        mask.scaling = new Vector3(1.2, 1.2, 1.2)
        mask.position = Vector3.Zero()
        
        // Set custom rotation: X=90°, Y=0°, Z=90°
        mask.rotation = new Vector3(Math.PI/2, 0, Math.PI/2)
        
        // Fit model to view using hierarchy bounding box
        if (engineRef.current && cameraRef.current) {
          fitMeshToView(mask, cameraRef.current, engineRef.current, { padding: 1.2 })
        }
        
        // Optimize model
        mask.freezeWorldMatrix()
        mask.doNotSyncBoundingInfo = true
        
        // Make model respond to pointer events
        mask.isPickable = true;
      }
      setIsLoading(false) // Model loaded successfully
    }).catch((error) => {
      console.error('Error loading GLB model:', error)
      // Create a fallback sphere if model fails to load
      const sphere = MeshBuilder.CreateSphere('sphere', { diameter: 2 }, scene)
      sphere.position = Vector3.Zero()
      maskRef.current = sphere
      setIsLoading(false) // Fallback model created
    })

    // Start render loop with FPS limiting for better performance
    let lastTime = 0
    engine.runRenderLoop(() => {
      const currentTime = performance.now()
      if (currentTime - lastTime > 33) {
        scene.render()
        lastTime = currentTime
      }
    })

    // Handle resize
    // Track last canvas size and guard interaction
    lastSizeRef.current = { w: engine.getRenderWidth(), h: engine.getRenderHeight() }
    const markInteracting = () => {
      interactingRef.current = true
      window.clearTimeout(resizeTimerRef.current as any)
      resizeTimerRef.current = window.setTimeout(() => { interactingRef.current = false }, 400)
    }
    canvasRef.current.addEventListener('mousedown', markInteracting)
    canvasRef.current.addEventListener('wheel', markInteracting, { passive: true })
    canvasRef.current.addEventListener('touchstart', markInteracting, { passive: true })

    const handleResize = () => {
      engine.resize()
      if (!maskRef.current || !cameraRef.current) return
      if (interactingRef.current) return
      const newW = engine.getRenderWidth()
      const newH = engine.getRenderHeight()
      const last = lastSizeRef.current
      lastSizeRef.current = { w: newW, h: newH }
      if (!last) {
        fitMeshToView(maskRef.current, cameraRef.current, engine, { padding: 1.2, lerp: 0.25 })
        return
      }
      const dw = Math.abs(newW - last.w)
      const dh = Math.abs(newH - last.h)
      if (dw > 40 || dh > 40) {
        fitMeshToView(maskRef.current, cameraRef.current, engine, { padding: 1.2, lerp: 0.25 })
      }
    }
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
  canvasRef.current?.removeEventListener('mousedown', markInteracting)
  canvasRef.current?.removeEventListener('wheel', markInteracting)
  canvasRef.current?.removeEventListener('touchstart', markInteracting)
  engine.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />
}

export function DiveproMaskCanvas() {
  const [isLoading, setIsLoading] = useState(true)
  const [debugInfo, setDebugInfo] = useState<DebugInfo | null>(null)
  const [showDebug, setShowDebug] = useState(true)

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div style={{ width: '100%', height: '100%' }}>
        <SceneComponent setIsLoading={setIsLoading} setDebugInfo={setDebugInfo} />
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
      
      {/* Debug Toggle Button */}
      <button
        onClick={() => setShowDebug(!showDebug)}
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          backgroundColor: showDebug ? 'rgba(76, 175, 80, 0.9)' : 'rgba(158, 158, 158, 0.9)',
          color: '#fff',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: '500',
          cursor: 'pointer',
          zIndex: 15,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.2s ease'
        }}
      >
        {showDebug ? 'Hide Debug' : 'Show Debug'}
      </button>

      {/* Debug Panel */}
      {debugInfo && showDebug && (
        <div style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          right: '16px',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
          fontSize: '12px',
          fontFamily: 'monospace',
          maxHeight: '200px',
          overflowY: 'auto',
          zIndex: 10
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {/* Camera Debug Info */}
            <div>
              <h4 style={{ margin: '0 0 8px 0', color: '#4CAF50', fontSize: '14px' }}>Camera</h4>
              <div><strong>Alpha:</strong> {debugInfo.camera.alpha.toFixed(3)} rad ({(debugInfo.camera.alpha * 180 / Math.PI).toFixed(1)}°)</div>
              <div><strong>Beta:</strong> {debugInfo.camera.beta.toFixed(3)} rad ({(debugInfo.camera.beta * 180 / Math.PI).toFixed(1)}°)</div>
              <div><strong>Radius:</strong> {debugInfo.camera.radius.toFixed(3)}</div>
              <div><strong>Position:</strong> ({debugInfo.camera.position.x.toFixed(2)}, {debugInfo.camera.position.y.toFixed(2)}, {debugInfo.camera.position.z.toFixed(2)})</div>
              <div><strong>Target:</strong> ({debugInfo.camera.target.x.toFixed(2)}, {debugInfo.camera.target.y.toFixed(2)}, {debugInfo.camera.target.z.toFixed(2)})</div>
            </div>
            
            {/* Model Debug Info */}
            <div>
              <h4 style={{ margin: '0 0 8px 0', color: '#2196F3', fontSize: '14px' }}>Model</h4>
              <div><strong>Position:</strong> ({debugInfo.model.position.x.toFixed(2)}, {debugInfo.model.position.y.toFixed(2)}, {debugInfo.model.position.z.toFixed(2)})</div>
              <div><strong>Rotation:</strong> ({debugInfo.model.rotation.x.toFixed(3)} rad, {debugInfo.model.rotation.y.toFixed(3)} rad, {debugInfo.model.rotation.z.toFixed(3)} rad)</div>
              <div><strong>Rotation (deg):</strong> ({(debugInfo.model.rotation.x * 180 / Math.PI).toFixed(1)}°, {(debugInfo.model.rotation.y * 180 / Math.PI).toFixed(1)}°, {(debugInfo.model.rotation.z * 180 / Math.PI).toFixed(1)}°)</div>
              <div><strong>Scale:</strong> ({debugInfo.model.scaling.x.toFixed(2)}, {debugInfo.model.scaling.y.toFixed(2)}, {debugInfo.model.scaling.z.toFixed(2)})</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}