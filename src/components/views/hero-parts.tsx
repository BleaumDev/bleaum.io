import type * as icons from "@/components/icons/product-icons"

// Parts the page heroes share. This file imports no hero art, so any of them can use it without an import loop.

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
