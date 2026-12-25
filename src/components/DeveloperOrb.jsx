
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { motion, useReducedMotion } from 'motion/react'
import { Code2 } from 'lucide-react'
import './DeveloperOrb.css'


// Technology labels

const technologies = [
  { name: 'HTML', className: 'orb-html' },
  { name: 'CSS', className: 'orb-css' },
  { name: 'JavaScript', className: 'orb-javascript' },
  { name: 'Python', className: 'orb-python' }
]


// 3D orbital ring

function OrbitRing({ rotation, color, radius }) {

  return (
    <mesh rotation={rotation}>

      <torusGeometry args={[radius, 0.009, 8, 128]} />

      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.65}
      />

    </mesh>
  )
}


// Background particles

function Particles() {

  const positions = useMemo(() => {

    const points = new Float32Array(90 * 3)

    for (let i = 0; i < points.length; i++) {
      points[i] = (Math.random() - 0.5) * 7
    }

    return points

  }, [])

  return (
    <points>

      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#818cf8"
        size={0.025}
        transparent
        opacity={0.65}
        depthWrite={false}
      />

    </points>
  )
}


// Main 3D universe

function Universe({ reducedMotion, pointer }) {

  const groupRef = useRef(null)
  const coreRef = useRef(null)
  const ringsRef = useRef(null)

  useFrame((_, delta) => {

    if (reducedMotion) return

    const smoothing = 1 - Math.exp(-5 * delta)

    if (groupRef.current) {

      groupRef.current.rotation.x +=
        (pointer.current.y * 0.35 -
          groupRef.current.rotation.x) * smoothing

      groupRef.current.rotation.y +=
        (pointer.current.x * 0.45 -
          groupRef.current.rotation.y) * smoothing

    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25
      coreRef.current.rotation.x += delta * 0.1
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.y += delta * 0.12
      ringsRef.current.rotation.z += delta * 0.08
    }

  })

  return (

    <group ref={groupRef}>

      <Particles />

      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={0}
        floatIntensity={0.35}
      >

        {/* Glowing inner core */}

        <group ref={coreRef}>

          <mesh>

            <icosahedronGeometry args={[1.05, 4]} />

            <MeshDistortMaterial
              color="#6366f1"
              emissive="#312e81"
              emissiveIntensity={0.5}
              distort={reducedMotion ? 0 : 0.2}
              speed={reducedMotion ? 0 : 1.8}
              roughness={0.3}
              metalness={0.45}
            />

          </mesh>


          {/* Outer wireframe */}

          <mesh>

            <icosahedronGeometry args={[1.25, 1]} />

            <meshBasicMaterial
              color="#22d3ee"
              wireframe
              transparent
              opacity={0.25}
            />

          </mesh>

        </group>


        {/* Orbital rings */}

        <group ref={ringsRef}>

          <OrbitRing
            radius={1.65}
            rotation={[Math.PI / 3, 0, 0]}
            color="#818cf8"
          />

          <OrbitRing
            radius={1.85}
            rotation={[0, Math.PI / 3, Math.PI / 4]}
            color="#22d3ee"
          />

          <OrbitRing
            radius={2}
            rotation={[Math.PI / 4, Math.PI / 2, 0]}
            color="#818cf8"
          />

        </group>

      </Float>

    </group>

  )
}


// Main React component

function DeveloperOrb() {

  const reducedMotion = useReducedMotion()

  const pointer = useRef({ x: 0, y: 0 })


  function handlePointerMove(event) {

    const rect =
      event.currentTarget.getBoundingClientRect()

    pointer.current = {
      x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((event.clientY - rect.top) / rect.height) * 2 - 1
    }

  }


  function handlePointerLeave() {
    pointer.current = { x: 0, y: 0 }
  }


  return (

    <div
      className="developer-orb"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >

      <div className="universe-glow" />


      {/* Three.js canvas */}

      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 45
        }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: true }}
        fallback={<div className="universe-fallback" />}
      >

        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 3, 3]}
          intensity={2.5}
          color="#818cf8"
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={18}
          color="#22d3ee"
        />

        <Universe
          reducedMotion={reducedMotion}
          pointer={pointer}
        />

      </Canvas>


      {/* Central coding icon */}

      <div className="universe-code">
        <Code2 size={58} strokeWidth={1.8} />
      </div>


      {/* Floating technology labels */}

      {technologies.map((tech, index) => (

        <motion.div
          key={tech.name}
          className={`universe-tech ${tech.className}`}
          animate={
            reducedMotion
              ? { y: 0 }
              : { y: [0, -8, 0] }
          }
          transition={{
            duration: 3 + index * 0.4,
            repeat: reducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
            delay: index * 0.3
          }}
        >

          <span className="universe-tech-dot" />

          {tech.name}

        </motion.div>

      ))}


      <span className="universe-caption">
        DEVELOPER UNIVERSE
      </span>

    </div>

  )
}

export default DeveloperOrb
