"use client";

import { useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SpinningCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.35;
      meshRef.current.rotation.y = time * 0.5;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = -time * 0.25;
      wireRef.current.rotation.y = -time * 0.45;
    }
  });

  return (
    <group>
      {/* Inner glowing core */}
      <mesh ref={meshRef}>
        <dodecahedronGeometry args={[0.42, 0]} />
        <meshBasicMaterial color="#0ea5e9" />
      </mesh>
      
      {/* Outer wireframe shell */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#14b8a6" wireframe transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

export function ThreeDLogoIcon() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Fallback static rotating graphic to avoid SSR hydration mismatch
    return (
      <div className="relative h-10 w-10 shrink-0 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-dashed border-primary/60 animate-[spin_8s_linear_infinite]" />
        <div className="h-2 w-2 rounded-full bg-primary" />
      </div>
    );
  }

  return (
    <div className="h-10 w-10 shrink-0 relative flex items-center justify-center">
      {/* Glow effect behind the Canvas */}
      <div className="absolute inset-2 rounded-full bg-primary/20 blur-[5px] animate-pulse pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full pointer-events-none"
      >
        <ambientLight intensity={1.5} />
        <SpinningCore />
      </Canvas>
    </div>
  );
}
