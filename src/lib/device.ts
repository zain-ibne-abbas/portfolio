export type Tier = 'none' | 'low' | 'high'

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Decide how much 3D the device can handle. */
export function detectTier(): Tier {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    if (!gl) return 'none'
  } catch {
    return 'none'
  }
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const narrow = window.innerWidth < 768
  const cores = navigator.hardwareConcurrency ?? 8
  return coarse || narrow || cores <= 4 ? 'low' : 'high'
}

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`
