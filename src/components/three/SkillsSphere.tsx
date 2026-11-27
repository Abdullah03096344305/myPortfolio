"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Color,
  MathUtils,
  Vector3,
  type Group,
  type Mesh,
  type Sprite,
  type SpriteMaterial,
} from "three";
import { getSkillHighlight, setSkillHighlight } from "@/components/sections/skills/skillStore";
import type { SphereItem } from "@/components/sections/skills/skillMeta";
import { fibonacciPoint, makeGlowTexture, makeLabelTexture } from "./skills/labelTexture";

export interface SkillsSphereProps {
  items: SphereItem[];
  /** Pause rendering when off-screen. */
  paused: boolean;
  /** Smaller sphere / fewer effects on touch & narrow screens. */
  lite: boolean;
  /** Allow drag-rotate (off on touch so the canvas never traps page scroll). */
  interactive: boolean;
}

const RADIUS = 2.4;
const LABEL_H = 0.3;
const BASE = new Color("#EDEDF2");
const tmpColor = new Color();
const tmpPos = new Vector3();
const camDir = new Vector3();

function readMonoFamily(): string {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-jetbrains-mono")
    .trim();
  return v || "ui-monospace, monospace";
}

function Label({
  item,
  position,
  family,
}: {
  item: SphereItem;
  position: [number, number, number];
  family: string;
}) {
  const sprite = useRef<Sprite>(null);
  const { texture, aspect } = useMemo(
    () => makeLabelTexture(item.name, family),
    [item.name, family],
  );
  const accent = useMemo(() => new Color(item.color), [item.color]);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((state, delta) => {
    const s = sprite.current;
    if (!s) return;
    const dt = Math.min(delta, 0.05);
    const mat = s.material as SpriteMaterial;
    const { category, skill } = getSkillHighlight();
    const isSkill = skill === item.name;
    const inCat = category !== null && category === item.category;
    const active = category !== null || skill !== null;

    s.getWorldPosition(tmpPos);
    camDir.copy(state.camera.position).normalize();
    const facing = (tmpPos.dot(camDir) / RADIUS + 1) / 2; // 0 back → 1 front
    const depth = 0.25 + 0.75 * facing;

    const targetScale = isSkill ? 1.4 : inCat ? 1.12 : 1;
    const targetOpacity = (active && !isSkill && !inCat ? 0.4 : 1) * depth;
    const k = 1 - Math.exp(-10 * dt);
    const sc = MathUtils.lerp(s.scale.y / LABEL_H, targetScale, k);
    s.scale.set(LABEL_H * aspect * sc, LABEL_H * sc, 1);
    mat.opacity = MathUtils.lerp(mat.opacity, targetOpacity, k);
    mat.color.lerp(isSkill || inCat ? accent : tmpColor.copy(BASE), k);
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setSkillHighlight({ skill: item.name, category: item.category });
  };
  const out = () => setSkillHighlight(null);

  return (
    <sprite
      ref={sprite}
      position={position}
      scale={[LABEL_H * aspect, LABEL_H, 1]}
      onPointerOver={over}
      onPointerOut={out}
    >
      <spriteMaterial map={texture} transparent depthWrite={false} opacity={0.8} />
    </sprite>
  );
}

function Core({ lite }: { lite: boolean }) {
  const mesh = useRef<Mesh>(null);
  const glow = useMemo(() => makeGlowTexture("#7C5CFF"), []);
  useEffect(() => () => glow.dispose(), [glow]);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.12;
    mesh.current.rotation.x += delta * 0.05;
  });
  return (
    <>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[RADIUS * 0.62, lite ? 1 : 2]} />
        <meshBasicMaterial color="#7C5CFF" wireframe transparent opacity={0.14} />
      </mesh>
      <sprite scale={[RADIUS * 1.9, RADIUS * 1.9, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} opacity={0.55} />
      </sprite>
    </>
  );
}

function Labels({ items }: { items: SphereItem[] }) {
  const [family, setFamily] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    const fam = readMonoFamily();
    document.fonts
      .load(`600 64px ${fam}`)
      .catch(() => undefined)
      .then(() => alive && setFamily(fam));
    return () => {
      alive = false;
    };
  }, []);
  const points = useMemo(
    () => items.map((_, i) => fibonacciPoint(i, items.length, RADIUS)),
    [items],
  );
  if (!family) return null;
  return (
    <group>
      {items.map((item, i) => (
        <Label key={item.name} item={item} position={points[i]} family={family} />
      ))}
    </group>
  );
}

/** Touch fallback: spin the group ourselves so no controls capture touch (page scroll keeps working). */
function Spin({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const g = useRef<Group>(null);
  useFrame((_, delta) => {
    if (enabled && g.current) g.current.rotation.y += Math.min(delta, 0.05) * 0.18;
  });
  return <group ref={g}>{children}</group>;
}

/** Interactive Fibonacci-sphere of skill labels with a wireframe core; drag to rotate. */
export default function SkillsSphere({ items, paused, lite, interactive }: SkillsSphereProps) {
  useEffect(() => () => setSkillHighlight(null), []);
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, lite ? 7.6 : 6.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={paused ? "never" : "always"}
      aria-hidden="true"
      onPointerMissed={() => setSkillHighlight(null)}
      style={interactive ? undefined : { touchAction: "pan-y" }}
    >
      <Spin enabled={!interactive}>
        <Core lite={lite} />
        <Labels items={items} />
      </Spin>
      {interactive && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.6}
          autoRotate
          autoRotateSpeed={0.8}
        />
      )}
    </Canvas>
  );
}
