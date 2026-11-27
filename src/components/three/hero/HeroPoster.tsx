import { BOUNDS, LAYOUT } from "./devLayout";

const CELL = 16;

/** Static fallback (no WebGL / reduced motion / loading): the finished brick developer + laptop, front view. */
export function HeroPoster() {
  // front-most voxel for every (x, y)
  const front = new Map<string, (typeof LAYOUT)[number]>();
  for (const v of LAYOUT) {
    const k = `${v.x},${v.y}`;
    const cur = front.get(k);
    if (!cur || v.z > cur.z) front.set(k, v);
  }
  const W = (BOUNDS.maxX - BOUNDS.minX + 1) * CELL;
  const H = (BOUNDS.maxY - BOUNDS.minY + 1) * CELL;
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute right-[-2%] top-1/2 w-[min(74vw,480px)] -translate-y-1/2 md:right-[6%]">
        <div
          className="absolute inset-[10%] rounded-full opacity-35 blur-3xl"
          style={{ background: "radial-gradient(circle, #7C5CFF 0%, transparent 60%)" }}
        />
        <svg viewBox={`0 0 ${W} ${H}`} className="relative w-full" role="presentation">
          {[...front.values()].map((v, i) => (
            <rect
              key={i}
              x={(v.x - BOUNDS.minX) * CELL + 1}
              y={(BOUNDS.maxY - v.y) * CELL + 1}
              width={CELL - 2}
              height={CELL - 2}
              rx={3}
              fill={v.color}
              fillOpacity={v.lit ? 0.95 : 0.85}
              stroke="#ffffff"
              strokeOpacity={0.06}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
