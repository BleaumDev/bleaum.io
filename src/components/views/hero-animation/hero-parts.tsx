import type * as icons from "@/components/icons/product-icons"
import { Box } from "./hero-scene"
import { pts } from "./hero-iso"

// Parts the page heroes share. This file imports no page's art, so any of them can use it without an import loop.

export const TILE = 76 // an icon tile's side, in the art's units

// A solid's side: copies of its face stepped back one unit at a time, farthest first, so the edge stays hard.
export const layers = (n: number) => Array.from({ length: n }, (_, i) => n - i)

// A report card shell: a white slab with a solid side.
export function Slab({ w, h }: { w: number; h: number }) {
  const card = { width: w, height: h, rx: 16 }
  return (
    <>
      {layers(10).map((k) => <rect key={k} x={k} y={k} {...card} fill={k === 10 ? "#B4C4D3" : "#6F849B"} />)}
      <rect {...card} fill="#F8FAFC" />
    </>
  )
}

// Icon tiles: html over the art, so the icons assemble themselves as they do everywhere else. (cx, cy) is a tile's
// middle in the art's units, and `delay` starts each icon assembling just as the intro pops its tile.
type Tile = { Icon: typeof icons.LockIcon; cx: number; cy: number }
export function IconTiles({ tiles, width, height, delay }: { tiles: Tile[]; width: number; height: number; delay: number }) {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`
  return tiles.map(({ Icon, cx, cy }, i) => (
    <div key={i} data-s="tile" className="absolute" style={{ left: pct(cx - TILE / 2, width), top: pct(cy - TILE / 2, height), width: pct(TILE, width) }}>
      <div className="grid aspect-square place-items-center rounded-[21%] bg-white shadow-[1px_1px_0_#6F849B,2px_2px_0_#6F849B,3px_3px_0_#6F849B,4px_4px_0_#6F849B,5px_5px_0_#6F849B,6px_6px_0_#6F849B,7px_7px_0_#B4C4D3]">
        <Icon className="h-auto w-[68%] text-navy-900 [stroke-width:2.25]" delay={delay + i * 0.12} />
      </div>
    </div>
  ))
}

export type Pt = readonly [number, number]
const GAP = 18 // road dot spacing
export const p = (...v: Pt[]) => v.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")

// A dotted road with a copper packet riding it, away from `from` (toward it when `inbound`). `i` staggers the packets.
// The Marketing, Industries, Reporting and Ecommerce heroes use it too.
export function Road({ from, to, inbound, i, glow = true }: { from: Pt; to: Pt; inbound?: boolean; i: number; glow?: boolean }) {
  const d = `M${p(from)}L${p(to)}`
  return (
    <>
      <path d={d} stroke="#DF9770" strokeWidth={6} strokeLinecap="round" strokeDasharray={`0 ${GAP}`} strokeOpacity={0.9} />
      {/* Packet: a soft glow and a bright core, riding the road */}
      {[
        { w: 22, c: "#DF9770", o: 0.3 },
        { w: 10, c: "#FFE2C6", o: 1 },
      ].slice(glow ? 0 : 1).map((s) => (
        <path
          key={s.w}
          d={d}
          pathLength={100}
          stroke={s.c}
          strokeOpacity={s.o}
          strokeWidth={s.w}
          strokeLinecap="round"
          strokeDasharray="0 100"
          className={`animate-packet motion-reduce:hidden ${inbound ? "[animation-direction:reverse]" : ""}`}
          style={{ animationDelay: `${-i * 0.9}s` }}
        />
      ))}
    </>
  )
}

// A small isometric shop on its slab, standing at (x, y).
export function Store({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 330} ${y - 262})`}>
      <g data-s="store">
        <Box x={-32} y={-32} z={-9} w={64} d={64} h={9} f={["#5E7690", "#3A5069", "#2A3F58"]} />
        <Box x={-21} y={-21} w={42} d={42} h={38} f={["#F8FAFC", "#F1F5F9", "#AFC0D0"]} />
        {/* Window and door on the shop front, a long window down the side */}
        <polygon points={pts([-16, 21, 5], [-3, 21, 5], [-3, 21, 19], [-16, 21, 19])} fill="#2C6391" />
        <polygon points={pts([4, 21, 0], [15, 21, 0], [15, 21, 20], [4, 21, 20])} fill="#0B1E31" />
        <polygon points={pts([21, -13, 9], [21, 11, 9], [21, 11, 23], [21, -13, 23])} fill="#2C6391" />
        <Box x={-24} y={-24} z={38} w={48} d={48} h={8} f={["#3A79A9", "#1D4A70", "#0F2F4C"]} />
        {/* Striped awning, sloping out over the front */}
        {[0, 1, 2, 3, 4].map((i) => {
          const [a, b] = [-21 + i * 8.4, -12.6 + i * 8.4]
          return (
            <g key={i}>
              <polygon points={pts([a, 21, 34], [b, 21, 34], [b, 32, 26], [a, 32, 26])} fill={i % 2 ? "#FFE2C6" : "#DF9770"} />
              <polygon points={pts([a, 32, 26], [b, 32, 26], [b, 32, 21], [a, 32, 21])} fill={i % 2 ? "#E8BE9C" : "#B9714A"} />
            </g>
          )
        })}
      </g>
    </g>
  )
}
