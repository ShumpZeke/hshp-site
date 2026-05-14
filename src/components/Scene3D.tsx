"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Helix() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });
  const spheres = [];
  const turns = 4;
  const perTurn = 18;
  for (let i = 0; i < turns * perTurn; i++) {
    const t = i / perTurn;
    const angle = t * Math.PI * 2;
    const y = (i / (turns * perTurn) - 0.5) * 4.5;
    spheres.push(
      <group key={i}>
        <mesh position={[Math.cos(angle) * 1.1, y, Math.sin(angle) * 1.1]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[Math.cos(angle + Math.PI) * 1.1, y, Math.sin(angle + Math.PI) * 1.1]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#a8e6cf" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    );
  }
  return (
    <group ref={ref}>
      {spheres}
      <mesh>
        <icosahedronGeometry args={[0.6, 4]} />
        <MeshDistortMaterial
          color="#0a1f44"
          distort={0.35}
          speed={1.5}
          metalness={0.8}
          roughness={0.15}
        />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <pointLight position={[-5, -3, 2]} intensity={0.8} color="#d4af37" />
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <Helix />
      </Float>
      <Environment preset="city" />
    </Canvas>
  );
}
