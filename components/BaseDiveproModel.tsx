"use client"

import { useState, useRef, useEffect } from 'react'
import { Scene, Engine, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, SceneLoader, AbstractMesh } from '@babylonjs/core'
import '@babylonjs/loaders/glTF'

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

interface BaseDiveproModelProps {
  cameraPosition?: { alpha: number; beta: number; radius: number }
  modelRotation?: Vector3
  modelPosition?: Vector3
  modelScale?: Vector3
  showDebug?: boolean
  enableMouseControls?: boolean // New prop for mouse controls
  onModelLoad?: () => void
}

// Keep track of instances to show debug info only for the first one
let instanceCount = 0;

export function BaseDiveproModel({
  cameraPosition,
  modelRotation,
  modelPosition,
  modelScale,
  showDebug = false,
  enableMouseControls = true, // Enable mouse controls by default
  onModelLoad
}: BaseDiveproModelProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [debugInfo, setDebugInfo] = useState<DebugInfo | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine | null>(null)
  const sceneRef = useRef<Scene | null>(null)
  const maskRef = useRef<AbstractMesh | null>(null)
  const cameraRef = useRef<ArcRotateCamera | null>(null)
  const isDebugEnabled = useRef(showDebug && instanceCount === 0).current;
  
  // Increment instance count on mount
  useEffect(() => {
    instanceCount++;
    
    // Cleanup function to decrement on unmount
    return () => {
      instanceCount = Math.max(0, instanceCount - 1);
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return

    // Create engine
    const engine = new Engine(canvasRef.current, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      antialias: true,
      adaptToDeviceRatio: true // Optimize for device pixel ratio
    })
    engineRef.current = engine

    // Create scene
    const scene = new Scene(engine)
    sceneRef.current = scene
    
    // Optimize scene
    scene.blockMaterialDirtyMechanism = true
    scene.useConstantAnimationDeltaTime = true // Fixed property name

    // Create camera with default or custom position
    const camera = new ArcRotateCamera(
      'camera',
      cameraPosition?.alpha ?? 3.167, // alpha (rotation around Y axis)
      cameraPosition?.beta ?? 1.502, // beta (rotation around X axis)
      cameraPosition?.radius ?? 12.468, // radius (zoom/distance)
      Vector3.Zero(), // target at origin
      scene
    )
    cameraRef.current = camera

    // Attach camera controls only if mouse controls are enabled
    if (enableMouseControls) {
      camera.attachControl(canvasRef.current, true) // Enable user control for better interactivity
      camera.setTarget(Vector3.Zero())
      
      // Configure camera behavior for better UX
      camera.lowerRadiusLimit = 5;    // Minimum zoom distance
      camera.upperRadiusLimit = 100;  // Maximum zoom distance
      camera.wheelDeltaPercentage = 0.01; // Smooth zooming
      camera.pinchDeltaPercentage = 0.01; // Smooth pinch zooming on touch devices
    }
    
    // Add camera change listeners for debug updates (only if showDebug is true)
    if (isDebugEnabled) {
      scene.onBeforeRenderObservable.add(() => {
        if (maskRef.current && cameraRef.current) {
          setDebugInfo({
            camera: {
              alpha: cameraRef.current.alpha,
              beta: cameraRef.current.beta,
              radius: cameraRef.current.radius,
              position: cameraRef.current.position.clone(),
              target: cameraRef.current.getTarget()
            },
            model: {
              position: maskRef.current.position.clone(),
              rotation: maskRef.current.rotation.clone(),
              scaling: maskRef.current.scaling.clone()
            }
          })
        }
      })
    }

    // Create light
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene)
    light.intensity = 0.7

    // Optimize rendering
    scene.freezeActiveMeshes()
    scene.autoClear = false // Improve performance by not clearing the color buffer

    // Load the GLB model with optimizations
    SceneLoader.ImportMeshAsync('', '/models/', '3D_Model.glb', scene).then((result) => {
      if (result.meshes.length > 0) {
        const mask = result.meshes[0]
        maskRef.current = mask
        
        // Apply custom transformations or defaults
        mask.scaling = modelScale || new Vector3(2, 2, 2)
        mask.position = modelPosition || Vector3.Zero()
        mask.rotation = modelRotation || new Vector3(Math.PI/2, 0, Math.PI/2)
        
        // Optimize model
        mask.freezeWorldMatrix()
        mask.doNotSyncBoundingInfo = true
        
        // Make model respond to pointer events if mouse controls are enabled
        if (enableMouseControls) {
          mask.isPickable = true;
        }
      }
      
      setIsLoading(false)
      if (onModelLoad) onModelLoad()
    }).catch((error) => {
      console.error('Error loading GLB model:', error)
      // Create a fallback sphere if model fails to load
      const sphere = MeshBuilder.CreateSphere('sphere', { diameter: 2 }, scene)
      sphere.position = Vector3.Zero()
      maskRef.current = sphere
      setIsLoading(false)
      if (onModelLoad) onModelLoad()
    })

    // Start render loop with optimizations
    let lastTime = 0
    const renderLoop = () => {
      const currentTime = performance.now()
      // Only render at 30fps for better performance
      if (currentTime - lastTime > 33) {
        scene.render()
        lastTime = currentTime
      }
      engine.runRenderLoop(renderLoop)
    }
    renderLoop()

    // Handle resize
    const handleResize = () => {
      engine.resize()
    }
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      scene.dispose()
      engine.dispose()
    }
  }, [cameraPosition, modelRotation, modelPosition, modelScale, onModelLoad, isDebugEnabled, enableMouseControls])

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div style={{ width: '100%', height: '100%' }}>
        <canvas 
          ref={canvasRef} 
          style={{ width: '100%', height: '100%', cursor: enableMouseControls ? 'grab' : 'default' }} 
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
      
      {/* Debug Panel - only shown for the first instance and if showDebug is true */}
      {debugInfo && isDebugEnabled && (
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