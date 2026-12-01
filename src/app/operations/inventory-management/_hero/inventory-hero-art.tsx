import * as icons from "@/components/icons/product-icons"
import { P, floorM, pts, rightM } from "@/components/views/hero-animation/hero-iso"
import { Box, Mark, Parcel } from "@/components/views/hero-animation/hero-scene"
import { IconTiles, Slab } from "@/components/views/hero-animation/hero-parts"
import { InventoryHeroIntro } from "./inventory-hero-intro"

// Inventory hero art: "count during the day, catch problems early". A tall stock rack. A scan frame runs along the
// shelves ticking each carton, the empty slot raises a variance alert, and a forklift moves a pallet across the floor.
// A stock-level card and a variance card float beside it. Wordless, so it adds no copy. Its own silhouette: a free
// standing rack, not the open box, platform, tablet, web store, megaphone, card terminal, city slab, magnifying glass
// or shield.
// Crisp and isometric, like the other heroes: solid sides, no soft shadows or glows.
// On load the scene builds itself: inventory-hero-intro.tsx animates the data-s hooks (keep them off elements that
// have their own transform attribute or CSS animation).
const FW = 612
const FH = 650

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const mist = "#EAF0F6"
const line = "#C9D5E1"
const slate = "#53687F"

// Where hero-iso.ts's origin lands in the art, and how much its units are scaled up.
const AT = [220, 330] as const
const SCALE = 1.1
const ISO = `translate(${AT[0]} ${AT[1]}) scale(${SCALE}) translate(-330 -262)`

// The rack: two bays long (x), 72 deep (y), three shelves.
const LONG = 246
const DEEP = 72
const TALL = 270
const SHELVES = [14, 100, 186]
const STEEL = ["#7FB0D6", "#2C6391", "#1C4B70"] as const
const BEAM = ["#24405E", copper, "#A9643F"] as const
const WIDE = 46 // a carton's side
const FRONT = 16 + WIDE // the y of every carton's front face
const SLOTS = [12, 64, 132, 184] // x of the four places on a shelf
// Carton heights by shelf, bottom up. 0 is the empty slot.
const STOCK = [
  [44, 56, 36, 50],
  [54, 38, 52, 0],
  [40, 52, 46, 34],
]
const MISSING = { x: SLOTS[3], z: SHELVES[1], h: 46 }
// The order the scan runs in: along the top shelf, then the middle one, ending at the gap.
const COUNTED = [2, 1].flatMap((s) => SLOTS.map((x, i) => ({ x, z: SHELVES[s], h: STOCK[s][i] }))).filter((c) => c.h)
const SCANS = [...COUNTED, MISSING]

const posts = (y: number) =>
  [0, 120, LONG - 6].map((x) => (
    <g key={x} data-s="post">
      <Box x={x} y={y} w={6} d={6} h={TALL} f={STEEL} />
    </g>
  ))

function Carton({ x, z, h }: { x: number; z: number; h: number }) {
  return (
    <g data-s="carton">
      <Parcel x={x} y={16} z={z} w={WIDE} h={h} />
      {/* Its barcode label, flat on the front face */}
      <g transform={rightM(x, FRONT, z)}>
        <rect x={6} y={-19} width={27} height={14} rx={2} fill="#FFFFFF" />
        {[0, 4, 7, 12, 15, 19].map((b, i) => <rect key={b} x={9 + b} y={-16} width={i % 3 ? 1.6 : 2.8} height={8} fill={ink} />)}
      </g>
    </g>
  )
}

// The slot that should hold a carton: its outline only.
function Gap() {
  const { x, z, h } = MISSING
  const [X, y, Y, Z] = [x + WIDE, 16, FRONT, z + h]
  const edge = { stroke: peach, strokeWidth: 2.2, strokeDasharray: "5 5", strokeLinecap: "round", fill: "none" } as const
  return (
    <g data-s="gap">
      <polygon points={pts([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} {...edge} />
      <polygon points={pts([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} {...edge} />
      <polygon points={pts([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} {...edge} />
    </g>
  )
}

function Rack() {
  return (
    <>
      {posts(0)}
      <g data-s="deck"><Box x={0} y={0} z={TALL} w={LONG} d={6} h={8} f={STEEL} /></g>
      {SHELVES.map((z, s) => (
        <g key={z}>
          <g data-s="deck">
            <Box x={0} y={0} z={z - 9} w={LONG} d={DEEP} h={9} f={BEAM} />
          </g>
          {STOCK[s].map((h, i) => (h ? <Carton key={i} x={SLOTS[i]} z={z} h={h} /> : <Gap key={i} />))}
        </g>
      ))}
      {/* Cross braces on the open end */}
      <g data-s="deck" stroke="#2C6391" strokeWidth={3}>
        {[0, 1].map((i) => {
          const [a, b] = [SHELVES[i], SHELVES[i + 1] - 9]
          return <polyline key={i} fill="none" points={pts([LONG - 3, 3, a], [LONG - 3, DEEP - 3, b], [LONG - 3, DEEP - 3, a], [LONG - 3, 3, b])} />
        })}
      </g>
      {posts(DEEP - 6)}
      <g data-s="deck"><Box x={0} y={DEEP - 6} z={TALL} w={LONG} d={6} h={8} f={BEAM} /></g>
    </>
  )
}

// The count: a frame and its scan line over each place in turn, and a tick left on every carton found.
function Count() {
  return (
    <>
      {COUNTED.map((c) => (
        <g key={`${c.x},${c.z}`} transform={rightM(c.x + WIDE - 8, FRONT, c.z + c.h - 8)}>
          <g data-s="tick">
            <circle r={10} fill={ink} stroke="#FFFFFF" strokeWidth={2.2} />
            <path d="M-4 0l3 3 5.5-6" stroke="#FFFFFF" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      {SCANS.map((c) => (
        <g key={`${c.x},${c.z}`} transform={rightM(c.x, FRONT, c.z + c.h)}>
          <g data-s="frame" data-h={c.h} opacity={0}>
            <path
              d={`M-4 8v-12h12M${WIDE - 8}-4h12v12M${WIDE + 4} ${c.h - 8}v12h-12M8 ${c.h + 4}h-12v-12`}
              stroke="#FFFFFF"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path data-s="scanline" d={`M-2 0h${WIDE + 4}`} stroke={peach} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        </g>
      ))}
    </>
  )
}

// The alert over the empty slot.
function Alert() {
  const [x, y] = P(MISSING.x + WIDE / 2, FRONT, MISSING.z + MISSING.h / 2)
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-s="alert">
        <circle r={12} stroke={copper} strokeWidth={2.5} className="origin-center animate-halo [transform-box:fill-box] motion-reduce:hidden" />
        <circle r={13} fill={copper} stroke="#FFFFFF" strokeWidth={2.5} />
        <path d="M0-6.500v7" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" />
        <circle cy={6} r={2} fill="#FFFFFF" />
      </g>
    </g>
  )
}

// ── The forklift, driving along x with its forks in front ──
const TRUCK = { x: 100, y: 210 }
const PAINT = ["#F2B48F", "#C47D56", "#A9643F"] as const
const DARK = ["#3A5069", "#143C5D", "#0A2138"] as const

const Wheel = ({ x, y }: { x: number; y: number }) => (
  <g transform={rightM(TRUCK.x + x, TRUCK.y + y, 11)}>
    <circle r={12} fill="#071321" stroke="#53687F" strokeWidth={2} />
    <circle r={5} fill="#8FA3B8" />
    <circle r={1.8} fill={ink} />
  </g>
)

function Forklift() {
  const { x, y } = TRUCK
  const post = (px: number, py: number) => <Box x={x + px} y={y + py} z={30} w={3} d={3} h={54} f={DARK} />
  const [hx, hy] = P(x + 34, y + 18, 30)
  return (
    <g data-s="forklift">
      <g data-s="drive">
        {[14, 48].map((w) => <Wheel key={w} x={w} y={0} />)}
        <Box x={x} y={y} z={10} w={16} d={36} h={34} f={PAINT} />
        <Box x={x + 16} y={y} z={10} w={44} d={36} h={21} f={PAINT} />
        {post(16, 2)}
        {post(52, 2)}
        {post(16, 31)}
        {/* The driver */}
        <g transform={`translate(${hx} ${hy})`}>
          <path d="M-8 0v-13a8 8 0 0 1 16 0V0z" fill="#FFFFFF" />
          <circle cy={-28} r={7} fill={peach} />
        </g>
        {post(52, 31)}
        <Box x={x + 13} y={y} z={84} w={45} d={36} h={5} f={DARK} />
        {[14, 48].map((w) => <Wheel key={w} x={w} y={37} />)}
        {/* The mast, then what rides up it */}
        {[4, 28].map((m) => <Box key={m} x={x + 61} y={y + m} z={4} w={5} d={5} h={96} f={STEEL} />)}
        <g data-s="lift">
          {[7, 25].map((m) => <Box key={m} x={x + 66} y={y + m} z={8} w={42} d={5} h={4} f={DARK} />)}
          <Box x={x + 70} y={y} z={12} w={40} d={36} h={7} f={["#E7BC98", "#B9714A", "#8F4F2F"]} />
          <Parcel x={x + 74} y={y + 2} z={19} w={32} h={24} />
          <Parcel x={x + 79} y={y + 7} z={43} w={22} h={18} />
        </g>
      </g>
    </g>
  )
}

// Live stock levels: three lines of stock, the last one running low.
const LEVELS = [
  { w: 62, c: ink },
  { w: 48, c: ink },
  { w: 18, c: copper },
]
function Stock() {
  return (
    <g transform="translate(8 188)">
      <g data-s="stock-card">
        <Slab w={126} h={152} />
        <rect x={14} y={15} width={58} height={8} rx={4} fill={ink} />
        <rect x={14} y={30} width={40} height={5} rx={2.5} fill={line} />
        {LEVELS.map((l, i) => (
          <g key={i} transform={`translate(14 ${52 + i * 33})`}>
            <rect width={22} height={22} rx={5} fill={i === 2 ? copper : "#2C6391"} />
            <path d="M4 8h14M11 4v4" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
            <rect x={31} y={2} width={50} height={5} rx={2.5} fill={line} />
            <rect x={31} y={13} width={68} height={8} rx={4} fill={mist} />
            <rect data-s="level" x={31} y={13} width={l.w} height={8} rx={4} fill={l.c} />
          </g>
        ))}
      </g>
    </g>
  )
}

// The variance: what should be there against what was counted, with the shortfall marked.
function Variance() {
  return (
    <g transform="translate(466 224)">
      <g data-s="variance-card">
        <Slab w={132} h={138} />
        <circle cx={28} cy={30} r={15} fill={ink} />
        <path d="M28 22v9" stroke={copper} strokeWidth={4} strokeLinecap="round" />
        <circle cx={28} cy={38} r={2.4} fill={copper} />
        <rect x={52} y={20} width={62} height={8} rx={4} fill={ink} />
        <rect x={52} y={34} width={42} height={5} rx={2.5} fill={line} />
        <rect x={14} y={62} width={34} height={5} rx={2.5} fill={slate} />
        <rect x={14} y={73} width={104} height={13} rx={4} fill="#2C6391" />
        <rect x={14} y={98} width={46} height={5} rx={2.5} fill={slate} />
        <rect x={14} y={109} width={74} height={13} rx={4} fill="#2C6391" />
        <rect data-s="short" x={92} y={109.5} width={26} height={12} rx={3.5} stroke={copper} strokeWidth={2.5} strokeDasharray="4 3" />
      </g>
    </g>
  )
}

// The four features of the page, set round the scene.
const TILES = [
  { Icon: icons.SopsIcon, cx: 74, cy: 82, tie: "M112 82H152" },
  { Icon: icons.StateSyncIcon, cx: 528, cy: 80, tie: "M490 80H420Q376 82 362 108" },
  { Icon: icons.OneSystemIcon, cx: 522, cy: 512, tie: "M484 512Q440 508 424 481" },
  { Icon: icons.InventoryIcon, cx: 358, cy: 598, tie: "M358 560Q360 528 378 501" },
]
// From the alert across to its card.
const REPORT = (() => {
  const [x, y] = P(MISSING.x + WIDE / 2, FRONT, MISSING.z + MISSING.h / 2)
  return `M${AT[0] + (x - 330) * SCALE + 18} ${AT[1] + (y - 262) * SCALE}H466`
})()

export function InventoryHeroArt() {
  return (
    <InventoryHeroIntro>
      <div className="relative aspect-[612/650] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <g transform={ISO}>
            {/* The mark printed across the floor */}
            <g data-s="floor" transform={floorM(120, 112)} fill={peach} fillOpacity={0.22}>
              <Mark r={200} gap={23} dot={4.6} />
            </g>
            <Rack />
            <Count />
          </g>
          {[...TILES.map((t) => t.tie), REPORT].map((d) => (
            <path key={d} data-s="tie" d={d} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
          ))}
          <g transform={ISO}>
            <Alert />
            <Forklift />
          </g>
          <Stock />
          <Variance />
        </svg>
        <IconTiles tiles={TILES} width={FW} height={FH} delay={2.6} />
      </div>
    </InventoryHeroIntro>
  )
}
