"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Torus } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function MedicalCross() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.3;
    ref.current.rotation.z += delta * 0.05;
  });
  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[1.6, 0.45, 0.45]} />
        <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.45, 1.6, 0.45]} />
        <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
      </mesh>
      <Torus args={[1.4, 0.02, 8, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#a8e6cf" metalness={0.6} />
      </Torus>
      <Torus args={[1.7, 0.02, 8, 64]} rotation={[Math.PI / 2.4, Math.PI / 6, 0]}>
        <meshStandardMaterial color="#a8e6cf" metalness={0.6} />
      </Torus>
      <Torus args={[2.0, 0.02, 8, 64]} rotation={[Math.PI / 1.6, -Math.PI / 6, 0]}>
        <meshStandardMaterial color="#d4af37" metalness={0.6} />
      </Torus>
    </group>
  );
}

export default function OrbitCross() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 5, 5]} intensity={1.4} />
      <pointLight position={[-4, -2, 2]} intensity={1} color="#a8e6cf" />
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <MedicalCross />
      </Float>
    </Canvas>
  );
}
