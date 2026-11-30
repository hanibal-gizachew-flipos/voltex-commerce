import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function VoltexCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 9.5;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5.5;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.16;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.65 + t * 0.28,
        delta * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.42,
        delta * 3
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.65;
      ring1Ref.current.rotation.z = t * 0.45;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.55;
      ring2Ref.current.rotation.x = Math.PI / 3;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = -t * 0.35;
      ring3Ref.current.rotation.y = t * 0.25;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.5;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.06;
    }
  });

  return (
    <>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.055} color="#FFD400" transparent opacity={0.75} />
      </points>

      <group ref={groupRef}>
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial color="#0f0f13" metalness={0.9} roughness={0.18} flatShading />
        </mesh>

        <mesh scale={1.15}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#FFD400"
            emissive="#FFD400"
            emissiveIntensity={1.35}
            wireframe
          />
        </mesh>

        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.75, 0.045, 24, 96]} />
          <meshStandardMaterial
            color="#FFD400"
            emissive="#FFD400"
            emissiveIntensity={0.75}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.12, 0.03, 20, 96]} />
          <meshStandardMaterial color="#f4f4f5" metalness={0.95} roughness={0.15} />
        </mesh>

        <mesh ref={ring3Ref}>
          <torusGeometry args={[2.48, 0.018, 16, 96]} />
          <meshStandardMaterial color="#FFD400" transparent opacity={0.45} />
        </mesh>

        {[
          [2.15, 0.75, 0.4],
          [-2.05, -0.65, 0.6],
          [0.45, 1.95, -0.9],
          [-1.35, 1.45, 0.5],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <octahedronGeometry args={[0.17, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 1 ? '#ffffff' : '#FFD400'}
              emissive={idx % 2 === 1 ? '#000000' : '#FFD400'}
              emissiveIntensity={0.6}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export function HeroScene3D() {
  return (
    <div className="w-full h-[390px] sm:h-[480px] lg:h-[560px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5.7], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={2.4} color="#ffffff" />
        <pointLight position={[-4, -3, 3]} intensity={4.5} color="#FFD400" />
        <pointLight position={[3, 4, -2]} intensity={3} color="#FFD400" />
        <VoltexCore />
      </Canvas>
    </div>
  );
}