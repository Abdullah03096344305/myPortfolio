"use client";

import { AdaptiveDpr, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useRef, useState } from "react";
import { MathUtils, type Group } from "three";
import { DevBuild } from "./hero/DevBuild";
import { Particles } from "./hero/Particles";
import type { ProgressRef } from "./hero/types";

export interface HeroSceneProps {
  /** 0→1 scroll progress through the hero. */
  progress: ProgressRef;
  /** Pause rendering (e.g. when the hero is off-screen). */
  paused: boolean;
  /** Mobile / touch: fewer particles, no bloom. */
  lite: boolean;
  /** Element whose pointer events drive the scene (the hero section). */
  eventSource?: HTMLElement;
}

function Rig({ lite, progress }: { lite: boolean; progress: ProgressRef }) {
  const group = useRef<Group>(null);
  const [bloom, setBloom] = useState(!lite);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const { x, y } = state.pointer;
    g.rotation.y = MathUtils.damp(g.rotation.y, x * 0.3, 3, dt);
    g.rotation.x = MathUtils.damp(g.rotation.x, -y * 0.12, 3, dt);
    g.position.y = MathUtils.damp(g.position.y, progress.current * 1.4, 6, dt);
  });

  return (
    <>
      <PerformanceMonitor onDecline={() => setBloom(false)} onFallback={() => setBloom(false)} flipflops={3} />
      <group position={lite ? [0, 1.0, -0.5] : [1.35, -0.05, 0]} scale={lite ? 0.62 : 1.0}>
        <group ref={group}>
          <DevBuild progress={progress} />
        </group>
      </group>
      <Particles count={lite ? 300 : 700} progress={progress} />
      {bloom && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.45} luminanceThreshold={0.85} luminanceSmoothing={0.3} mipmapBlur />
        </EffectComposer>
      )}
    </>
  );
}

/** Hero WebGL scene: a tiny developer holding a laptop, assembled brick by brick over a faint construction plate. */
export default function HeroScene({ progress, paused, lite, eventSource }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.6, 7], fov: 38 }}
      onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={paused ? "never" : "always"}
      eventSource={eventSource}
      eventPrefix="client"
      aria-hidden="true"
    >
      <AdaptiveDpr pixelated />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={14} color="#7C5CFF" />
      <pointLight position={[4, -1, 4]} intensity={10} color="#22D3EE" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3.5} color="#ffffff" position={[0, 5, -4]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 2, 6]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#7C5CFF" position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#22D3EE" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
      </Environment>
      <Rig lite={lite} progress={progress} />
    </Canvas>
  );
}
