import { lazy, Suspense, useMemo } from 'react'
import { detectTier, prefersReducedMotion } from '../lib/device'

const Scene = lazy(() => import('./Scene'))

/**
 * Fixed background layer holding the 3D scene.
 * - 'none' tier (no WebGL): static gradient fallback, nothing is downloaded.
 * - Scene code is lazy-loaded so the page text appears first.
 */
export default function SceneLayer() {
  const tier = useMemo(detectTier, [])
  const reduced = useMemo(prefersReducedMotion, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink"
    >
      {/* Fallback / loading backdrop: a warm glow on a dark room */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 70% 35%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%), radial-gradient(80% 60% at 50% 110%, #15181c, transparent)',
        }}
      />
      {tier !== 'none' && (
        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <Scene tier={tier} reduced={reduced} />
          </Suspense>
        </div>
      )}
      {/* Dimmer: the scene steps back where content needs the space (opacity set from the scene) */}
      <div id="scene-dim" className="absolute inset-0 bg-ink" style={{ opacity: 0 }} />
      {/* Vignette keeps text legible over the scene */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 40%, transparent 45%, rgba(11,12,14,0.75) 100%), linear-gradient(to bottom, rgba(11,12,14,0.55), transparent 18%, transparent 80%, rgba(11,12,14,0.7))',
        }}
      />
    </div>
  )
}
