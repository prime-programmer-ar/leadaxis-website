"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/components/motion/useMotionPrefs";
import { AxisPulseMark } from "@/components/brand/Logo";

function NodeNetwork({ count = 48 }: { count?: number }) {
  const points = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      arr.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 6,
        ),
      );
    }
    return arr;
  }, [count]);

  const positions = useMemo(() => {
    const flat = new Float32Array(points.length * 3);
    points.forEach((p, i) => {
      flat[i * 3] = p.x;
      flat[i * 3 + 1] = p.y;
      flat[i * 3 + 2] = p.z;
    });
    return flat;
  }, [points]);

  const linePositions = useMemo(() => {
    const segs: number[] = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].distanceTo(points[j]) < 2.4) {
          segs.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
        }
      }
    }
    return new Float32Array(segs);
  }, [points]);

  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.04;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#35D6E0" size={0.06} sizeAttenuation transparent opacity={0.85} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4C5FF2" transparent opacity={0.28} />
      </lineSegments>
    </group>
  );
}

function AxisPulseMesh({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      mouse.current.y * 0.12 + Math.sin(t * 0.4) * 0.05,
      0.05,
    );
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouse.current.x * 0.14 + t * 0.15,
      0.05,
    );
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={group} scale={1.15}>
        {/* Extruded crosshair arms */}
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[2.6, 0.12, 0.12]} />
          <meshStandardMaterial color="#E8ECF7" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[2.6, 0.12, 0.12]} />
          <meshStandardMaterial color="#E8ECF7" metalness={0.7} roughness={0.25} />
        </mesh>
        {/* Pulse torus — glassy metallic gradient rim */}
        <mesh rotation={[Math.PI / 2.4, 0.2, 0.3]}>
          <torusGeometry args={[0.85, 0.07, 16, 64, Math.PI * 1.35]} />
          <meshPhysicalMaterial
            color="#35D6E0"
            metalness={0.85}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive="#4C5FF2"
            emissiveIntensity={0.35}
            transparent
            opacity={0.92}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshStandardMaterial
            color="#35D6E0"
            emissive="#4C5FF2"
            emissiveIntensity={0.8}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>
        <pointLight color="#35D6E0" intensity={1.4} distance={6} />
        <pointLight position={[1.5, 1, 1]} color="#4C5FF2" intensity={0.8} distance={5} />
      </group>
    </Float>
  );
}

function Scene({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mouse.current.x * 0.45, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, mouse.current.y * 0.25, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 4, 2]} intensity={0.7} color="#A6AEC4" />
      <NodeNetwork />
      <AxisPulseMesh mouse={mouse} />
    </>
  );
}

export function HeroSceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, #4C5FF2 28%, transparent), transparent 60%)",
        }}
      />
      <div className="relative scale-150 opacity-90">
        <AxisPulseMark size={120} className="text-slate-200" />
      </div>
    </div>
  );
}

export function HeroScene() {
  const reduced = usePrefersReducedMotion();
  const [webgl, setWebgl] = useState(true);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const ok = !!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
      setWebgl(ok);
    } catch {
      setWebgl(false);
    }
  }, []);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced]);

  if (reduced || !webgl) return <HeroSceneFallback />;

  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 6], fov: 42 }}
      >
        <Scene mouse={mouse} />
      </Canvas>
    </div>
  );
}
