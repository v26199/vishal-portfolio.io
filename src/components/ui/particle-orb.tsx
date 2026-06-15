"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function OrbMesh() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const count = 1800; // Optimal particle count for visuals and performance
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      // Golden spiral distribution on sphere surface
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;
      
      const r = 2.0 + Math.random() * 0.15; // Base radius with slight noise
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      // Interpolate colors between Sky Blue (0ea5e9) and Cyber Teal (14b8a6)
      const mix = Math.random();
      cols[i * 3] = THREE.MathUtils.lerp(0.05, 0.08, mix);     // R (low red)
      cols[i * 3 + 1] = THREE.MathUtils.lerp(0.65, 0.72, mix);  // G (moderate green)
      cols[i * 3 + 2] = THREE.MathUtils.lerp(0.91, 0.65, mix);  // B (high blue)
    }
    return [pos, cols];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      // Slowly rotate orb in both axes
      pointsRef.current.rotation.y = time * 0.07;
      pointsRef.current.rotation.x = time * 0.035;
      
      // Wave deformation
      const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const positionsArray = posAttr.array as Float32Array;
      
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const x = positionsArray[i3];
        const y = positionsArray[i3 + 1];
        const z = positionsArray[i3 + 2];
        
        // Swell particles slightly using a sine wave based on distance and time
        const dist = Math.sqrt(x*x + y*y + z*z);
        const wave = Math.sin(dist * 3.0 - time * 1.5) * 0.003;
        positionsArray[i3] = x * (1 + wave);
        positionsArray[i3 + 1] = y * (1 + wave);
        positionsArray[i3 + 2] = z * (1 + wave);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function ParticleOrb() {
  return (
    <div className="w-full h-[320px] sm:h-[380px] lg:h-[450px] relative flex items-center justify-center">
      {/* Background glow radial behind the WebGL Canvas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 rounded-full bg-ai-500/10 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 rounded-full bg-cyber-500/10 blur-[60px] pointer-events-none" />
      
      <Canvas camera={{ position: [0, 0, 4.8], fov: 60 }} className="w-full h-full max-w-full z-10">
        <ambientLight intensity={0.6} />
        <OrbMesh />
      </Canvas>
    </div>
  );
}
