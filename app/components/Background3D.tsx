"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type Background3DProps = {
  themeMode?: "light" | "dark";
};

const hashNoise = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

function PointCloud({ color }: { color: string }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 1400;
    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      data[i3] = (hashNoise(i + 1) - 0.5) * 42;
      data[i3 + 1] = (hashNoise(i + 501) - 0.5) * 20;
      data[i3 + 2] = (hashNoise(i + 901) - 0.5) * 28;
    }

    return data;
  }, []);

  useFrame((state) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    points.rotation.y = state.clock.elapsedTime * 0.018;
    points.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.045}
        opacity={0.36}
        transparent
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function MovingGrid({
  majorColor,
  minorColor,
}: {
  majorColor: string;
  minorColor: string;
}) {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    const grid = gridRef.current;

    if (!grid) {
      return;
    }

    grid.position.y = -5.4 + Math.sin(state.clock.elapsedTime * 0.25) * 0.18;
    const opacity = 0.2 + Math.sin(state.clock.elapsedTime * 0.4) * 0.04;

    if (Array.isArray(grid.material)) {
      grid.material.forEach((material) => {
        material.transparent = true;
        material.opacity = opacity;
      });
      return;
    }

    grid.material.transparent = true;
    grid.material.opacity = opacity;
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[60, 48, majorColor, minorColor]}
      position={[0, -5.4, -3]}
      rotation={[0.18, 0, 0]}
    />
  );
}

export default function Background3D({
  themeMode = "dark",
}: Background3DProps) {
  const isLight = themeMode === "light";
  const bgColor = isLight ? "#f8fafc" : "#020617";
  const fogColor = isLight ? "#dbe7f7" : "#020617";
  const pointColor = isLight ? "#1e3a8a" : "#22d3ee";
  const majorGridColor = isLight ? "#1e3a8a" : "#0ea5e9";
  const minorGridColor = isLight ? "#93c5fd" : "#082f49";

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 12], fov: 52 }} dpr={[1, 1.6]}>
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[fogColor, 8, 34]} />
        <PointCloud color={pointColor} />
        <MovingGrid majorColor={majorGridColor} minorColor={minorGridColor} />
      </Canvas>
    </div>
  );
}
