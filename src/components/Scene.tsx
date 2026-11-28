import { useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, PerformanceMonitor, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { sceneStore } from '../lib/scene-store'
import type { Tier } from '../lib/device'

type V3 = [number, number, number]
type Keyframe = { cam: V3; look: V3; pos: V3; scale: number; rot: number; dim: number }

/**
 * One keyframe per page section (same order as the [data-scene] elements).
 * The object group slides to the side that is free of text and the camera
 * makes small dolly moves, so the scene supports the content without
 * competing with it.
 */
const KEYFRAMES: Keyframe[] = [
  { cam: [0, 0.7, 8.6], look: [0, 0.2, 0], pos: [2.1, 0, 0], scale: 1, rot: 0.4, dim: 0 }, // home
  { cam: [0, 1.0, 8.6], look: [0, 0.2, 0], pos: [2.9, 0, -0.5], scale: 0.95, rot: 1.3, dim: 0.1 }, // about
  { cam: [0, 1.8, 9.4], look: [0, 0, 0], pos: [3.2, 1.6, -4.5], scale: 0.8, rot: 2.3, dim: 0.55 }, // projects
  { cam: [0, 0.8, 9.0], look: [0, 0, 0], pos: [4.2, 0.4, -3.2], scale: 0.7, rot: 3.2, dim: 0.45 }, // design
  { cam: [0, 1.2, 8.6], look: [0, 0.1, 0], pos: [3.6, 0, -1.8], scale: 0.8, rot: 4.1, dim: 0.3 }, // skills
  { cam: [0, 0.9, 8.8], look: [0, 0.1, 0], pos: [-3.8, 0, -1.8], scale: 0.8, rot: 5.0, dim: 0.3 }, // experience
  { cam: [0, 0.6, 7.2], look: [0, 0.6, 0], pos: [2.6, -0.2, -1], scale: 1, rot: 6.7, dim: 0.45 }, // contact
]
const CASE_KEYFRAME: Keyframe = {
  cam: [0, 1.0, 10.5],
  look: [0, 0, 0],
  pos: [4.6, -0.6, -4.5],
  scale: 0.6,
  rot: 0.8,
  dim: 0.55,
}

const lerp = THREE.MathUtils.lerp
const damp = THREE.MathUtils.damp

function mix(a: Keyframe, b: Keyframe, t: number): Keyframe {
  const v = (x: V3, y: V3): V3 => [lerp(x[0], y[0], t), lerp(x[1], y[1], t), lerp(x[2], y[2], t)]
  return {
    cam: v(a.cam, b.cam),
    look: v(a.look, b.look),
    pos: v(a.pos, b.pos),
    scale: lerp(a.scale, b.scale, t),
    rot: lerp(a.rot, b.rot, t),
    dim: lerp(a.dim, b.dim, t),
  }
}

function Floaty({
  children,
  amp = 0.08,
  speed = 0.6,
  phase = 0,
  animate,
}: {
  children: ReactNode
  amp?: number
  speed?: number
  phase?: number
  animate: boolean
}) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const g = ref.current
    if (!g || !animate) return
    const t = clock.elapsedTime
    g.position.y = Math.sin(t * speed + phase) * amp
    g.rotation.z = Math.sin(t * speed * 0.7 + phase) * 0.04
  })
  return <group ref={ref}>{children}</group>
}

const stone = { color: '#3a3e46', roughness: 0.55, metalness: 0.12 } as const

function Rig({ tier, reduced }: { tier: Tier; reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const light = useRef<THREE.PointLight>(null)
  const rim = useRef<THREE.DirectionalLight>(null)
  const orbMat = useRef<THREE.MeshBasicMaterial>(null)
  const glowMat = useRef<THREE.SpriteMaterial>(null)
  const dimEl = useRef<HTMLElement | null>(null)
  const orb = useRef<THREE.Group>(null)
  const { camera, size } = useThree()

  const cur = useRef<Keyframe>({
    ...KEYFRAMES[0],
    cam: [...KEYFRAMES[0].cam],
    look: [...KEYFRAMES[0].look],
    pos: [...KEYFRAMES[0].pos],
  })
  const tops = useRef<number[]>([])
  const frame = useRef(0)
  const accent = useMemo(() => new THREE.Color(sceneStore.accent), [])
  const accentTarget = useMemo(() => new THREE.Color(), [])
  const lookAt = useMemo(() => new THREE.Vector3(), [])
  const white = useMemo(() => new THREE.Color('#ffffff'), [])
  const glowTex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    gr.addColorStop(0, 'rgba(255,255,255,0.95)')
    gr.addColorStop(0.2, 'rgba(255,255,255,0.35)')
    gr.addColorStop(0.55, 'rgba(255,255,255,0.08)')
    gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  }, [])

  useFrame(({ clock, pointer }, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const narrow = size.width < 768

    // Accent colour follows the picker in the Design section.
    accentTarget.set(sceneStore.accent)
    accent.lerp(accentTarget, 0.08)
    light.current?.color.copy(accent)
    rim.current?.color.copy(accent)
    orbMat.current?.color.copy(accent).lerp(white, 0.55)
    glowMat.current?.color.copy(accent)

    if (orb.current && !reduced) {
      const s = 1 + Math.sin(clock.elapsedTime * 1.6) * 0.06
      orb.current.scale.setScalar(s)
    }

    if (!dimEl.current) dimEl.current = document.getElementById('scene-dim')
    // On narrow screens text covers the whole width, so the scene is dimmed further.
    if (dimEl.current) dimEl.current.style.opacity = String(Math.max(cur.current.dim, narrow ? 0.4 : 0))

    if (reduced) return

    // Work out which keyframe pair the scroll position sits between.
    if (frame.current++ % 20 === 0) {
      tops.current = Array.from(document.querySelectorAll('[data-scene]')).map(
        (el) => el.getBoundingClientRect().top + window.scrollY,
      )
    }
    let target: Keyframe
    if (sceneStore.mode === 'case' || tops.current.length < 2) {
      target = sceneStore.mode === 'case' ? CASE_KEYFRAME : KEYFRAMES[0]
    } else {
      const y = window.scrollY + window.innerHeight * 0.5
      let i = 0
      for (let k = 0; k < tops.current.length; k++) if (tops.current[k] <= y) i = k
      const a = Math.min(i, KEYFRAMES.length - 1)
      const b = Math.min(i + 1, KEYFRAMES.length - 1)
      const end = tops.current[i + 1] ?? tops.current[i] + window.innerHeight
      const frac = (y - tops.current[i]) / Math.max(end - tops.current[i], 1)
      // Dwell on each keyframe for the first third of the section, then move on.
      const t = THREE.MathUtils.smootherstep(Math.min(Math.max(frac, 0), 1), 0.3, 1)
      target = mix(KEYFRAMES[a], KEYFRAMES[b], i >= KEYFRAMES.length - 1 ? 0 : t)
    }

    if (narrow) {
      target = { ...target, pos: [0, target.pos[1], target.pos[2] - 2.5], scale: target.scale * 0.8 }
    }

    const c = cur.current
    const k = 3.2
    for (let n = 0; n < 3; n++) {
      c.cam[n] = damp(c.cam[n], target.cam[n], k, dt)
      c.look[n] = damp(c.look[n], target.look[n], k, dt)
      c.pos[n] = damp(c.pos[n], target.pos[n], k, dt)
    }
    c.scale = damp(c.scale, target.scale, k, dt)
    c.rot = damp(c.rot, target.rot, k, dt)
    c.dim = damp(c.dim, target.dim, k, dt)

    const px = narrow ? 0 : pointer.x
    const py = narrow ? 0 : pointer.y
    camera.position.set(c.cam[0] + px * 0.45, c.cam[1] + py * 0.25, c.cam[2])
    lookAt.set(c.look[0], c.look[1], c.look[2])
    camera.lookAt(lookAt)

    const g = group.current
    if (g) {
      g.position.set(c.pos[0], c.pos[1], c.pos[2])
      g.scale.setScalar(c.scale)
      g.rotation.y = c.rot + clock.elapsedTime * 0.05 + px * 0.15
      g.rotation.x = py * -0.05
    }
  })

  const animate = !reduced
  return (
    <>
      <ambientLight intensity={0.5} color="#9db0cc" />
      <directionalLight position={[-5, 6, 4]} intensity={1.5} color="#a9bddb" />
      <directionalLight ref={rim} position={[5, 2, -4]} intensity={0.7} color="#ff8a3d" />

      <group ref={group} position={KEYFRAMES[0].pos} scale={KEYFRAMES[0].scale}>
        <group position={[0, 0, 0]} rotation={[0.35, 0.6, 0.1]}>
          <Floaty amp={0.1} speed={0.5} animate={animate}>
            <RoundedBox args={[1.7, 1.7, 1.7]} radius={0.06} smoothness={3}>
              <meshStandardMaterial {...stone} />
            </RoundedBox>
          </Floaty>
        </group>
        <group position={[-1.7, 0.9, -0.9]} rotation={[0.2, 0.3, -0.25]}>
          <Floaty amp={0.12} speed={0.42} phase={1.3} animate={animate}>
            <RoundedBox args={[1.2, 1.5, 1.2]} radius={0.05} smoothness={3}>
              <meshStandardMaterial color="#2a3544" roughness={0.6} metalness={0.1} />
            </RoundedBox>
          </Floaty>
        </group>
        <group position={[1.5, -1.0, 0.6]} rotation={[0.5, -0.4, 0.6]}>
          <Floaty amp={0.09} speed={0.55} phase={2.4} animate={animate}>
            <RoundedBox args={[1.3, 1.3, 1.3]} radius={0.05} smoothness={3}>
              <meshStandardMaterial color="#353a42" roughness={0.5} metalness={0.15} />
            </RoundedBox>
          </Floaty>
        </group>
        <group position={[1.2, 0.9, -0.4]} rotation={[0.3, 0, 0.5]}>
          <Floaty amp={0.07} speed={0.7} phase={0.6} animate={animate}>
            <mesh>
              <cylinderGeometry args={[0.35, 0.35, 1.5, tier === 'high' ? 48 : 24]} />
              <meshStandardMaterial color="#15171a" roughness={0.4} metalness={0.3} />
            </mesh>
          </Floaty>
        </group>
        <group position={[-1.0, -1.3, 0.8]} rotation={[1.1, 0.2, 0.4]}>
          <Floaty amp={0.06} speed={0.65} phase={3.1} animate={animate}>
            <mesh>
              <cylinderGeometry args={[0.3, 0.3, 1.1, tier === 'high' ? 48 : 24]} />
              <meshStandardMaterial color="#3a2418" roughness={0.5} metalness={0.2} />
            </mesh>
          </Floaty>
        </group>

        <group ref={orb} position={[0.3, 2.15, 0.1]}>
          <pointLight ref={light} intensity={38} distance={16} decay={2} color="#ff8a3d" />
          <mesh>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshBasicMaterial ref={orbMat} color="#ffd9b0" toneMapped={false} />
          </mesh>
          <sprite scale={[3.4, 3.4, 1]}>
            <spriteMaterial
              ref={glowMat}
              map={glowTex}
              color="#ff8a3d"
              transparent
              opacity={0.85}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </sprite>
        </group>
      </group>

      {/* Floor fades into the background through fog */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.3, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#0e1013" roughness={0.95} metalness={0} />
      </mesh>
      {tier === 'high' && (
        <ContactShadows
          position={[0, -2.28, 0]}
          opacity={0.55}
          scale={22}
          blur={3}
          far={5}
          resolution={256}
          color="#000000"
        />
      )}
    </>
  )
}

export default function Scene({ tier, reduced }: { tier: Tier; reduced: boolean }) {
  const [dpr, setDpr] = useState(tier === 'high' ? 1.5 : 1.5)
  return (
    <Canvas
      aria-hidden="true"
      dpr={dpr}
      frameloop={reduced ? 'demand' : 'always'}
      camera={{ fov: 35, position: KEYFRAMES[0].cam, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <color attach="background" args={['#0b0c0e']} />
      <fog attach="fog" args={['#0b0c0e', 10, 24]} />
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(1.5)}
      />
      <Rig tier={tier} reduced={reduced} />
    </Canvas>
  )
}
