"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Scales() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.15;
      const tilt = Math.sin(clock.elapsedTime * 0.6) * 0.08;
      group.current.rotation.z = tilt;
    }
  });

  return (
    <group ref={group}>
      {/* Central pillar */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 2, 16]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Base */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[0.6, 0.7, 0.12, 32]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Crossbeam */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2.4, 0.05, 0.05]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Left dish */}
      <mesh position={[-1.1, 0, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.4, 0.15, 32, 1, true]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* Right dish */}
      <mesh position={[1.1, 0, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.4, 0.15, 32, 1, true]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* Chains */}
      {[-1.1, 1.1].map((x) => (
        <mesh key={x} position={[x, 0.25, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.5, 8]} />
          <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#C9A84C" />
        <pointLight position={[-3, 2, 2]} intensity={0.5} color="#F5F0E8" />
        <Scales />
      </Canvas>
    </div>
  );
}
