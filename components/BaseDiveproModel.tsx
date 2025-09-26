"use client"

import { useState, useRef, useEffect, useCallback } from 'react'
import { Scene, Engine, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, SceneLoader, AbstractMesh, BoundingBox, FramingBehavior, Color4 } from '@babylonjs/core'
import '@babylonjs/loaders/glTF'
import { fitMeshToView } from '@/lib/fitToView'

// Device detection utilities
const useDeviceType = () => {
  const [deviceType, setDeviceType] = useState<'mobile' | 'tablet' | 'desktop'>('desktop')
  
  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth
      if (width < 768) {
        setDeviceType('mobile')
      } else if (width < 1024) {
        setDeviceType('tablet')
      } else {
        setDeviceType('desktop')
      }
    }
    
    checkDevice()
    window.addEventListener('resize', checkDevice)
    return () => window.removeEventListener('resize', checkDevice)
  }, [])
  
  return deviceType
}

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
  enableMouseControls?: boolean
  onModelLoad?: () => void
  sectionId?: string
  fitToView?: boolean // New prop to enable auto-fitting
  // Mobile/responsive props
  mobileCameraPosition?: { alpha: number; beta: number; radius: number }
  tabletCameraPosition?: { alpha: number; beta: number; radius: number }
  mobileModelScale?: Vector3
  tabletModelScale?: Vector3
  disableInteractionOnMobile?: boolean
}

// Keep track of instances to show debug info only for the first one
let instanceCount = 0;
const debugInstances = new Set<string>();

export function BaseDiveproModel({
  cameraPosition,
  modelRotation,
  modelPosition,
  modelScale,
  showDebug = false,
  enableMouseControls = true,
  onModelLoad,
  sectionId = "default",
  fitToView = true, // Enable auto-fitting by default
  // Responsive props
  mobileCameraPosition,
  tabletCameraPosition,
  mobileModelScale,
  tabletModelScale,
  disableInteractionOnMobile = false
}: BaseDiveproModelProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [debugInfo, setDebugInfo] = useState<DebugInfo | null>(null)
  const deviceType = useDeviceType()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine | null>(null)
  const sceneRef = useRef<Scene | null>(null)
  const maskRef = useRef<AbstractMesh | null>(null)
  const cameraRef = useRef<ArcRotateCamera | null>(null)
  const lastSizeRef = useRef<{ w: number; h: number } | null>(null)
  const resizeTimerRef = useRef<number | null>(null)
  const interactingRef = useRef(false)
  
  // Only show debug for the first instance or if explicitly requested for this section (and not on mobile)
  const isDebugEnabled = useRef(showDebug && (instanceCount === 0 || sectionId === "hero") && deviceType !== 'mobile').current;
  
  // Increment instance count on mount
  useEffect(() => {
    instanceCount++;
    debugInstances.add(sectionId);
    
    // Cleanup function to decrement on unmount
    return () => {
      instanceCount = Math.max(0, instanceCount - 1);
      debugInstances.delete(sectionId);
    };
  }, [sectionId]);

  // Function to fit the model to the camera view
  const fitModelToView = (mesh: AbstractMesh, camera: ArcRotateCamera, smooth = true) => {
    if (!mesh || !camera || !engineRef.current) return;
    // Use our deterministic fit using the hierarchy bounding box
    fitMeshToView(mesh, camera, engineRef.current, { padding: 1.2, lerp: smooth ? 0.25 : 0, minRadius: 0.2, maxRadius: 2000 })
  }

  // Fit without altering model scaling; rely on camera radius for visual size
  const fitWithoutRescale = (mesh: AbstractMesh, camera: ArcRotateCamera) => {
    if (!engineRef.current) return
    fitMeshToView(mesh, camera, engineRef.current, { padding: 1.2, lerp: 0.2, minRadius: 0.2, maxRadius: 2000 })
  }

  // Get responsive camera position based on device type
  const getResponsiveCameraPosition = useCallback(() => {
    if (deviceType === 'mobile' && mobileCameraPosition) {
      return mobileCameraPosition
    }
    if (deviceType === 'tablet' && tabletCameraPosition) {
      return tabletCameraPosition
    }
    return cameraPosition || { alpha: 3.167, beta: 1.502, radius: 12.468 }
  }, [deviceType, mobileCameraPosition, tabletCameraPosition, cameraPosition])

  // Get responsive model scale based on device type
  const getResponsiveModelScale = useCallback(() => {
    if (deviceType === 'mobile' && mobileModelScale) {
      return mobileModelScale
    }
    if (deviceType === 'tablet' && tabletModelScale) {
      return tabletModelScale
    }
    return modelScale || new Vector3(1.2, 1.2, 1.2)
  }, [deviceType, mobileModelScale, tabletModelScale, modelScale])

  // Check if mouse controls should be enabled
  const shouldEnableMouseControls = useCallback(() => {
    if (disableInteractionOnMobile && deviceType === 'mobile') {
      return false
    }
    return enableMouseControls
  }, [disableInteractionOnMobile, deviceType, enableMouseControls])

  useEffect(() => {
    if (!canvasRef.current) return

    // Device-specific engine settings
    const engineOptions = {
      preserveDrawingBuffer: true,
      stencil: true,
      // Enable alpha so the canvas can be transparent without disabling autoClear
      alpha: true,
      antialias: deviceType !== 'mobile', // Disable antialiasing on mobile for performance
      adaptToDeviceRatio: true,
      // Mobile-specific optimizations
      ...(deviceType === 'mobile' && {
        powerPreference: 'low-power' as WebGLPowerPreference,
        failIfMajorPerformanceCaveat: false
      })
    }

    // Create engine
    const engine = new Engine(canvasRef.current, true, engineOptions)
    engineRef.current = engine

    // Create scene
    const scene = new Scene(engine)
    sceneRef.current = scene
    // Keep background transparent but still clear the frame each render
    scene.clearColor = new Color4(0, 0, 0, 0)
    
    // Optimize scene
    scene.blockMaterialDirtyMechanism = true
    scene.useConstantAnimationDeltaTime = true

    // Get responsive camera position
    const responsiveCameraPos = getResponsiveCameraPosition()
    
    // Create camera with responsive position
    const camera = new ArcRotateCamera(
      'camera',
      responsiveCameraPos.alpha,
      responsiveCameraPos.beta,
      responsiveCameraPos.radius,
      Vector3.Zero(),
      scene
    )
    cameraRef.current = camera

    // Attach camera controls only if mouse controls are enabled
    const controlsEnabled = shouldEnableMouseControls()
    if (controlsEnabled) {
      camera.attachControl(canvasRef.current, true)
      camera.setTarget(Vector3.Zero())
      
      // Configure camera behavior for better UX with device-specific settings
      if (deviceType === 'mobile') {
        // Mobile-optimized camera limits and sensitivity
        camera.lowerRadiusLimit = Math.max(responsiveCameraPos.radius * 0.5, 3);
        camera.upperRadiusLimit = Math.min(responsiveCameraPos.radius * 3, 50);
        camera.wheelDeltaPercentage = 0.02; // More sensitive for mobile
        camera.pinchDeltaPercentage = 0.02;
        camera.panningSensibility = 200; // Less sensitive panning
      } else if (deviceType === 'tablet') {
        // Tablet-optimized settings
        camera.lowerRadiusLimit = Math.max(responsiveCameraPos.radius * 0.4, 4);
        camera.upperRadiusLimit = Math.min(responsiveCameraPos.radius * 4, 80);
        camera.wheelDeltaPercentage = 0.015;
        camera.pinchDeltaPercentage = 0.015;
        camera.panningSensibility = 150;
      } else {
        // Desktop settings
        camera.lowerRadiusLimit = 5;
        camera.upperRadiusLimit = 100;
        camera.wheelDeltaPercentage = 0.01;
        camera.pinchDeltaPercentage = 0.01;
      }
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
  // Ensure the frame is cleared every render to avoid "ghosting" while interacting
  scene.autoClear = true
  scene.autoClearDepthAndStencil = true

    // Load the GLB model with optimizations
    SceneLoader.ImportMeshAsync('', '/models/', '3D_Model.glb', scene).then((result) => {
      if (result.meshes.length > 0) {
        const mask = result.meshes[0]
        maskRef.current = mask
        
        // Apply responsive transformations
        const responsiveScale = getResponsiveModelScale()
        mask.scaling = responsiveScale
        mask.position = modelPosition || Vector3.Zero()
        mask.rotation = modelRotation || new Vector3(Math.PI/2, 0, Math.PI/2)
        
        // If fitToView is enabled, automatically fit the model to the camera view with device-specific padding
        if (fitToView && camera) {
          const fitOptions = {
            padding: deviceType === 'mobile' ? 1.5 : deviceType === 'tablet' ? 1.3 : 1.2,
            lerp: deviceType === 'mobile' ? 0.1 : 0.2, // Faster transition on mobile
            minRadius: deviceType === 'mobile' ? 3 : 0.2,
            maxRadius: deviceType === 'mobile' ? 50 : 2000
          }
          // Use fit options for responsive behavior
          fitMeshToView(mask, camera, engineRef.current!, fitOptions)
        }
        
        // Optimize model
        mask.freezeWorldMatrix()
        mask.doNotSyncBoundingInfo = true
        
        // Make model respond to pointer events if controls are enabled
        if (controlsEnabled) {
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

    // Start render loop with device-specific FPS limiting
    let lastTime = 0
    const targetFPS = deviceType === 'mobile' ? 30 : 60 // Lower FPS on mobile
    const frameInterval = 1000 / targetFPS
    
    engine.runRenderLoop(() => {
      const currentTime = performance.now()
      if (currentTime - lastTime > frameInterval) {
        scene.render()
        lastTime = currentTime
      }
    })

    // Handle resize
    // Track last canvas size for meaningful refits only
    lastSizeRef.current = {
      w: engine.getRenderWidth(),
      h: engine.getRenderHeight()
    }

    // User interaction guard with device-specific events
    const markInteracting = () => {
      interactingRef.current = true
      window.clearTimeout(resizeTimerRef.current as any)
      const timeout = deviceType === 'mobile' ? 600 : 400 // Longer timeout on mobile
      resizeTimerRef.current = window.setTimeout(() => {
        interactingRef.current = false
      }, timeout)
    }
    
    // Add appropriate event listeners based on device
    if (controlsEnabled) {
      canvasRef.current.addEventListener('mousedown', markInteracting)
      canvasRef.current.addEventListener('wheel', markInteracting, { passive: true })
      canvasRef.current.addEventListener('touchstart', markInteracting, { passive: true })
      canvasRef.current.addEventListener('touchmove', markInteracting, { passive: true })
      canvasRef.current.addEventListener('touchend', markInteracting, { passive: true })
    }

    const handleResize = () => {
      engine.resize()
      if (!fitToView || !maskRef.current || !cameraRef.current) return
      if (interactingRef.current) return
      
      const newW = engine.getRenderWidth()
      const newH = engine.getRenderHeight()
      const last = lastSizeRef.current
      lastSizeRef.current = { w: newW, h: newH }
      
      if (!last) {
        // Initial fit with device-specific options
        const fitOptions = {
          padding: deviceType === 'mobile' ? 1.5 : deviceType === 'tablet' ? 1.3 : 1.2,
          lerp: deviceType === 'mobile' ? 0.1 : 0.2,
          minRadius: deviceType === 'mobile' ? 3 : 0.2,
          maxRadius: deviceType === 'mobile' ? 50 : 2000
        }
        fitMeshToView(maskRef.current, cameraRef.current, engineRef.current!, fitOptions)
        return
      }
      
      const dw = Math.abs(newW - last.w)
      const dh = Math.abs(newH - last.h)
      const threshold = deviceType === 'mobile' ? 20 : 40 // More sensitive on mobile
      
      if (dw > threshold || dh > threshold) {
        // Meaningful resize (orientation change, breakpoint), refit
        const fitOptions = {
          padding: deviceType === 'mobile' ? 1.5 : deviceType === 'tablet' ? 1.3 : 1.2,
          lerp: deviceType === 'mobile' ? 0.15 : 0.25,
          minRadius: deviceType === 'mobile' ? 3 : 0.2,
          maxRadius: deviceType === 'mobile' ? 50 : 2000
        }
        fitMeshToView(maskRef.current, cameraRef.current, engineRef.current!, fitOptions)
      }
    }
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      if (controlsEnabled && canvasRef.current) {
        canvasRef.current.removeEventListener('mousedown', markInteracting)
        canvasRef.current.removeEventListener('wheel', markInteracting)
        canvasRef.current.removeEventListener('touchstart', markInteracting)
        canvasRef.current.removeEventListener('touchmove', markInteracting)
        canvasRef.current.removeEventListener('touchend', markInteracting)
      }
      scene.dispose()
      engine.dispose()
    }
  }, [cameraPosition, modelRotation, modelPosition, modelScale, onModelLoad, isDebugEnabled, enableMouseControls, fitToView, deviceType, getResponsiveCameraPosition, getResponsiveModelScale, shouldEnableMouseControls])

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div style={{ width: '100%', height: '100%' }}>
        <canvas 
          ref={canvasRef} 
          style={{ 
            width: '100%', 
            height: '100%', 
            cursor: shouldEnableMouseControls() ? (deviceType === 'mobile' ? 'default' : 'grab') : 'default',
            touchAction: shouldEnableMouseControls() ? 'none' : 'auto' // Prevent scroll interference on touch devices
          }} 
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
      
      {/* Debug Panel - only shown for the first instance or hero section and if showDebug is true */}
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