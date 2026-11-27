"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, CanvasTexture, Color, type Points } from "three";
import type { ProgressRef } from "./types";

function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.4, "rgba(255,255,255,0.5)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new CanvasTexture(canvas);
}

/** Sparse dust shell around the scene; rotates slowly and spreads out as the hero scrolls away. */
export function Particles({ count, progress }: { count: number; progress: ProgressRef }) {
  const ref = useRef<Points>(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new Color("#9A9AB0"), new Color("#9A9AB0"), new Color("#EDEDF2"), new Color("#7C5CFF")];
    // Deterministic pseudo-random so re-mounts look identical.
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 3.5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[Math.floor(rand() * palette.length)];
      colors.set([c.r, c.g, c.b], i * 3);
    }
    return { positions, colors };
  }, [count]);

  const texture = useMemo(() => makeDotTexture(), []);

  useFrame((_, delta) => {
    const p = ref.current;
    if (!p) return;
    const dt = Math.min(delta, 0.05);
    p.rotation.y += dt * 0.03;
    p.rotation.x += dt * 0.01;
    p.scale.setScalar(1 + progress.current * 0.8);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={AdditiveBlending}
        map={texture}
        alphaMap={texture}
      />
    </points>
  );
}
