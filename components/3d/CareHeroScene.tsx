"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// Scratch variables to ensure ZERO allocations in render loop
const tempPointer = new THREE.Vector2();
const targetRotation = new THREE.Vector3();

function CareCrystal({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const crystalRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    // Smooth pointer tracking using delta
    tempPointer.set(state.pointer.x * 0.4, state.pointer.y * 0.3);
    targetRotation.set(-tempPointer.y, tempPointer.x, 0);

    if (crystalRef.current) {
      crystalRef.current.rotation.x = THREE.MathUtils.damp(
        crystalRef.current.rotation.x,
        targetRotation.x,
        3,
        delta
      );
      crystalRef.current.rotation.y = THREE.MathUtils.damp(
        crystalRef.current.rotation.y,
        targetRotation.y + state.clock.getElapsedTime() * 0.35,
        3,
        delta
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += 0.4 * delta;
      ringRef.current.rotation.x += 0.2 * delta;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= 0.3 * delta;
      ring2Ref.current.rotation.y += 0.25 * delta;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Outer Floating Wellness Ring (Brand Blue / Gold Sheen) */}
      <mesh ref={ringRef} scale={1.55} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.35, 0.025, 32, 100]} />
        <meshStandardMaterial
          color="#2563eb"
          emissive="#004aad"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Inner Accent Ring (Sunset Amber / Gold) */}
      <mesh ref={ring2Ref} scale={1.3} rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[1.2, 0.02, 32, 100]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.85}
        />
      </mesh>

      {/* Core Organic Care Crystal */}
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={reducedMotion ? 0 : 0.6}
        floatIntensity={reducedMotion ? 0 : 0.8}
      >
        <mesh ref={crystalRef} scale={1.15} castShadow receiveShadow>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#ffffff"
            emissive="#004aad"
            emissiveIntensity={0.25}
            distort={reducedMotion ? 0 : 0.32}
            speed={reducedMotion ? 0 : 1.8}
            roughness={0.12}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transmission={0.65}
            ior={1.45}
            thickness={1.2}
          />
        </mesh>
      </Float>
    </group>
  );
}

function FloatingParticles({ count = 35 }: { count?: number }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = THREE.MathUtils.randFloatSpread(360);
      const phi = THREE.MathUtils.randFloatSpread(360);
      const radius = 2.4 + Math.random() * 1.8;

      p[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
      p[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
      p[i * 3 + 2] = radius * Math.cos(theta);
    }
    return p;
  }, [count]);

  const particlesRef = useRef<THREE.Points>(null!);

  useFrame((_, delta) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.15 * delta;
      particlesRef.current.rotation.x += 0.08 * delta;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[points, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#38bdf8"
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function CareHeroScene() {
  const [isMounted, setIsMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  if (!isMounted) {
    // Elegant SSR placeholder with soft ambient glow
    return (
      <div className="w-full h-full min-h-[380px] sm:min-h-[440px] flex items-center justify-center relative">
        <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-brandBlue-500/20 via-sky-400/20 to-gold-400/20 animate-pulse blur-2xl" />
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[380px] sm:min-h-[440px] relative pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        {/* Balanced Three-Point Lighting */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[6, 8, 5]} intensity={2.2} color="#ffffff" castShadow />
        <directionalLight position={[-6, -4, -3]} intensity={1.5} color="#004aad" />
        <pointLight position={[0, 4, 2]} intensity={1.2} color="#f59e0b" />

        {/* 3D Elements */}
        <CareCrystal reducedMotion={reducedMotion} />
        {!reducedMotion && <FloatingParticles count={32} />}

        {/* Soft Contact Ground Shadow */}
        <ContactShadows
          position={[0, -2, 0]}
          opacity={0.4}
          scale={6}
          blur={2.5}
          far={3.5}
          color="#004aad"
        />
      </Canvas>
    </div>
  );
}
