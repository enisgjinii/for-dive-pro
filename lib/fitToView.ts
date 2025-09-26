import { AbstractMesh, ArcRotateCamera, Engine, Vector3 } from '@babylonjs/core'

export type FitToViewOptions = {
  // Extra space around the model (1.2 = 20% padding)
  padding?: number
  // Whether to adjust camera zoom limits relative to fit radius
  adjustCameraLimits?: boolean
  // Clamp radius to avoid extreme values due to bad bounds
  minRadius?: number
  maxRadius?: number
  // Smoothly transition radius instead of snapping
  lerp?: number // 0..1; e.g., 0.25 for gentle easing
}

// Compute a good camera radius to fit the mesh within the canvas using its bounding box
export function fitMeshToView(
  mesh: AbstractMesh,
  camera: ArcRotateCamera,
  engine: Engine,
  options: FitToViewOptions = {}
) {
  if (!mesh || !camera || !engine) return

  const padding = options.padding ?? 1.25 // make it a little smaller in view

  // Ensure world matrices are up-to-date
  mesh.computeWorldMatrix(true)

  // Build a hierarchy bounding sphere for orientation-invariant fitting
  const nodes: AbstractMesh[] = [mesh, ...mesh.getChildMeshes(false)]
  const spheres: { center: Vector3; radius: number }[] = []
  for (const n of nodes) {
    try {
      n.computeWorldMatrix(true)
      const bi = n.getBoundingInfo?.()
      if (!bi) continue
      const r = bi.boundingSphere.radiusWorld
      const c = bi.boundingSphere.centerWorld
      if (isFinite(r) && r > 0 && isFinite(c.x) && isFinite(c.y) && isFinite(c.z)) {
        spheres.push({ center: c.clone(), radius: r })
      }
    } catch {}
  }
  if (spheres.length === 0) return

  // Approximate union sphere: compute AABB of all spheres, then radius by farthest extent
  let minX = Infinity, minY = Infinity, minZ = Infinity
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity
  for (const s of spheres) {
    minX = Math.min(minX, s.center.x - s.radius)
    minY = Math.min(minY, s.center.y - s.radius)
    minZ = Math.min(minZ, s.center.z - s.radius)
    maxX = Math.max(maxX, s.center.x + s.radius)
    maxY = Math.max(maxY, s.center.y + s.radius)
    maxZ = Math.max(maxZ, s.center.z + s.radius)
  }
  const center = new Vector3((minX + maxX) / 2, (minY + maxY) / 2, (minZ + maxZ) / 2)
  let unionRadius = 0
  for (const s of spheres) {
    const d = Vector3.Distance(s.center, center) + s.radius
    unionRadius = Math.max(unionRadius, d)
  }
  if (!isFinite(unionRadius) || unionRadius <= 0) return

  // Canvas aspect and camera FOVs
  const width = engine.getRenderWidth()
  const height = engine.getRenderHeight() || 1
  const aspect = width / height
  const vFov = camera.fov // vertical FOV in radians
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect)

  // Distances required to fit a sphere of radius R
  const distForHeight = unionRadius / Math.tan(vFov / 2)
  const distForWidth = unionRadius / Math.tan(hFov / 2)

  // Choose the larger distance and add padding so the model looks a bit smaller
  const baseRadius = Math.max(distForHeight, distForWidth)
  let radius = (baseRadius || unionRadius || 1) * padding

  // Clamp radius to sane limits
  const minR = options.minRadius ?? 0.2
  const maxR = options.maxRadius ?? 1e4
  radius = Math.min(Math.max(radius, minR), maxR)

  // Position camera target at the model center and set radius
  camera.setTarget(center)
  if (typeof options.lerp === 'number' && options.lerp > 0 && options.lerp < 1) {
    camera.radius = camera.radius + (radius - camera.radius) * options.lerp
  } else {
    camera.radius = radius
  }

  // Keep sensible limits so users can zoom
  if (options.adjustCameraLimits !== false) {
    camera.lowerRadiusLimit = Math.max(radius * 0.3, 0.1)
    camera.upperRadiusLimit = radius * 5
    camera.minZ = Math.max(radius * 0.01, 0.01)
    camera.maxZ = radius * 20
  }

  return { center, size: new Vector3(maxX - minX, maxY - minY, maxZ - minZ), radius }
}
