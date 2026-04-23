import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial, TorusKnot, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Ultra-Detailed Physical Materials ─── */

function LiquidChromeKnot({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_state, delta) => {
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.2;
    ref.current.position.y = position[1] + Math.sin(_state.clock.elapsedTime * 0.5) * 0.5;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.2}>
      <TorusKnot ref={ref} args={[1, 0.4, 256, 64]} position={position} scale={scale}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={1}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2.5}
        />
      </TorusKnot>
    </Float>
  );
}

function FrostedGlassSphere({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_state, delta) => {
    ref.current.rotation.x += delta * 0.1;
    ref.current.rotation.y -= delta * 0.15;
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <Sphere ref={ref} args={[1, 64, 64]} position={position} scale={scale}>
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={1}
          chromaticAberration={0.03}
          anisotropy={0.1}
          distortion={0.3}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color="#f0f0f0"
          roughness={0.2}
          clearcoat={0.8}
        />
      </Sphere>
    </Float>
  );
}

function ObsdianCapsule({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_state, delta) => {
    ref.current.rotation.z += delta * 0.1;
    ref.current.rotation.x = Math.sin(_state.clock.elapsedTime * 0.3) * 0.5;
  });

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
      <Cylinder ref={ref} args={[0.5, 0.5, 2, 32]} position={position} scale={scale}>
        <meshPhysicalMaterial
          color="#050505"
          metalness={0.9}
          roughness={0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          envMapIntensity={1}
        />
      </Cylinder>
    </Float>
  );
}

/* ─── Immersive Scene ─── */

function Scene() {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const positions = isMobile ? {
    knot: [0, 3, -4] as [number, number, number],
    sphere: [0, -0.5, -3] as [number, number, number],
    capsule: [0, -4, -5] as [number, number, number],
  } : {
    knot: [-5, 2, -4] as [number, number, number],
    sphere: [4.5, -1.5, -3] as [number, number, number],
    capsule: [-3, -3, -5] as [number, number, number],
  };

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#a0aec0" />

      {/* Main hero background elements */}
      <LiquidChromeKnot position={positions.knot} scale={isMobile ? 0.9 : 1.2} />
      <FrostedGlassSphere position={positions.sphere} scale={isMobile ? 1.3 : 1.8} />
      <ObsdianCapsule position={positions.capsule} scale={isMobile ? 1.0 : 1.5} />
    </>
  );
}

export default function FloatingShapes() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ 
          antialias: true, 
          alpha: true, 
          powerPreference: "high-performance"
        }}
        performance={{ min: 0.5 }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
