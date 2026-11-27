"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, InstancedMesh, MathUtils, Object3D, type Group } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { BOUNDS, LAPTOP, LAYOUT } from "./devLayout";
import type { ProgressRef } from "./types";

const CELL = 0.12; // world size of one brick
const TILT = -0.2; // laptop screen leans back ~11°
const GAP = 0.0075; // seconds between bricks
const FALL = 0.55;
const N = LAYOUT.length;
const BUILD = N * GAP + FALL;
const HOLD = 4;
const TEAR_STAGGER = 0.0016;
const CYCLE = BUILD + HOLD + N * TEAR_STAGGER + 0.9;

const CX = (BOUNDS.minX + BOUNDS.maxX) / 2;
const CY = (BOUNDS.minY + BOUNDS.maxY) / 2;
const CZ = (BOUNDS.minZ + BOUNDS.maxZ) / 2;
const PIVOT_Y = LAPTOP.y + 0.5;
const PIVOT_Z = LAPTOP.z;

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const easeOutBack = (x: number) => 1 + 2.15 * Math.pow(x - 1, 3) + 1.15 * Math.pow(x - 1, 2);

interface Placed {
  px: number;
  py: number;
  pz: number;
  tilted: boolean;
  idx: number;
  color: Color;
  lit: number;
  screen: boolean;
  slot: number;
}

function layoutPlaced() {
  const placed: Placed[] = [];
  let bodyCount = 0;
  let screenCount = 0;
  const sin = Math.sin(TILT);
  const cos = Math.cos(TILT);
  LAYOUT.forEach((v, idx) => {
    let y = v.y;
    let z = v.z;
    if (v.tilted) {
      const dy = v.y - PIVOT_Y;
      const dz = v.z - PIVOT_Z;
      y = PIVOT_Y + dy * cos - dz * sin;
      z = PIVOT_Z + dy * sin + dz * cos;
    }
    const screen = v.kind === "screen";
    placed.push({
      px: (v.x - CX) * CELL,
      py: (y - CY) * CELL,
      pz: (z - CZ) * CELL,
      tilted: v.tilted,
      idx,
      color: new Color(v.color),
      lit: v.lit,
      screen,
      slot: screen ? screenCount++ : bodyCount++,
    });
  });
  return { placed, bodyCount, screenCount };
}

/** A tiny brick-built developer holding up a laptop; assembles brick by brick, holds, dismantles, repeats. */
export function DevBuild({ progress }: { progress: ProgressRef }) {
  const body = useRef<InstancedMesh>(null);
  const screen = useRef<InstancedMesh>(null);
  const sway = useRef<Group>(null);
  const dummy = useRef(new Object3D());
  const tmp = useRef(new Color());
  const flashColor = useRef(new Color(2.4, 2.4, 2.8));
  const screenFlash = useRef(new Color(1, 1, 1));
  const { placed, bodyCount, screenCount } = useMemo(() => layoutPlaced(), []);
  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 3, 0.14), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const mb = body.current;
    const ms = screen.current;
    if (!mb || !ms) return;
    const clock = state.clock.elapsedTime;
    const t = clock % CYCLE;
    const tearStart = BUILD + HOLD;
    const d = dummy.current;
    d.rotation.order = "YXZ";

    for (const p of placed) {
      const start = p.idx * GAP;
      const u = MathUtils.clamp((t - start) / FALL, 0, 1);
      const e = u >= 1 ? 1 : easeOutBack(u);
      let scale = u > 0 ? 1 : 0;
      let drop = (1 - e) * 16;
      const tear = MathUtils.clamp((t - tearStart - (N - 1 - p.idx) * TEAR_STAGGER) / 0.45, 0, 1);
      if (tear > 0) {
        scale = 1 - tear;
        drop -= tear * 2;
      }
      const h1 = hash(p.idx + 1);
      const h2 = hash(p.idx + 101);
      const k = 1 - e;
      d.position.set(p.px + (h1 - 0.5) * 8 * k * CELL, p.py + drop * CELL, p.pz + (h2 - 0.5) * 8 * k * CELL);
      d.rotation.set((p.tilted ? TILT : 0) + (h1 - 0.5) * 2.2 * k, 0, (h2 - 0.5) * 2.2 * k);
      const s = CELL * 0.94 * scale;
      d.scale.set(s, s, s);
      d.updateMatrix();

      const since = t - start - FALL;
      const flash = since > 0 && since < 1.2 ? Math.exp(-since * 5) : 0;
      const target = p.screen ? ms : mb;
      target.setMatrixAt(p.slot, d.matrix);

      if (p.screen && p.lit) {
        const shimmer = 0.82 + 0.14 * Math.sin(clock * 2.4 + p.px * 9 + p.py * 6);
        tmp.current.copy(p.color).multiplyScalar(shimmer).lerp(screenFlash.current, Math.min(1, flash * 0.8));
      } else {
        tmp.current.copy(p.color).lerp(flashColor.current, Math.min(1, flash * 0.6));
      }
      target.setColorAt(p.slot, tmp.current);
    }
    for (const m of [mb, ms]) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }

    const g = sway.current;
    if (g) g.rotation.y = -0.3 + Math.sin(clock * 0.4) * 0.18 + progress.current * 0.6;
  });

  const floorY = (BOUNDS.minY - 0.5 - CY) * CELL - 0.01;
  return (
    <group ref={sway}>
      <instancedMesh ref={body} args={[geometry, undefined, bodyCount]} frustumCulled={false}>
        <meshStandardMaterial roughness={0.38} metalness={0.4} />
      </instancedMesh>
      <instancedMesh ref={screen} args={[geometry, undefined, screenCount]} frustumCulled={false}>
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {/* construction plate */}
      <group position={[0, floorY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <circleGeometry args={[1.9, 96]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.03} depthWrite={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[1.89, 1.91, 128]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.3} depthWrite={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[2.45, 2.46, 128]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.1} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
