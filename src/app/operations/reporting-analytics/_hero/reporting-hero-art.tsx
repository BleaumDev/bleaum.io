import * as icons from "@/components/icons/product-icons"
import { Box, Mark } from "./hero-animation/hero-scene"
import { floorM, pts } from "./hero-animation/hero-iso"
import { Road, type Pt } from "./integrations-hero-art"
import { ReportingCtaIntro, ReportingHeroIntro } from "./reporting-hero-intro"

// Reporting hero art: "see your business clearly". A big magnifying glass over a dim spreadsheet: outside it the data is
// rows of grey cells, inside it a live dashboard. Three stores send their data up into the lens, and a donut report
// floats beside it. Wordless, so it adds no copy. Its own silhouette: not the open box (Home, Integrations), the
// platform (Industries), the POS tablet, the web store (Ecommerce), the megaphone (Marketing), the card terminal
// (Payments) or the city slab (Delivery).
// A little 3D: slabs, rim and handle have solid sides, the chart has solid bars, the donut is tipped back and the
// stores are isometric. Kept crisp on purpose: front faces stay straight, solid colours, no soft shadows or glows, and
// nothing large drifting (a moving edge renders soft).
// On load the scene builds itself: reporting-hero-intro.tsx animates the data-s hooks (keep them off elements that
// have their own transform attribute or CSS animation).
const FW = 612
const FH = 650
const TILE = 76

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const mist = "#EAF0F6"
const line = "#C9D5E1"
const slate = "#53687F"

const LENS = { x: 352, y: 236, r: 168 }
// Bar heights inside the lens; the trend runs above their tops. The last bar is the flagged peak.
const BARS = [50, 78, 62, 104, 90, 138]
const barX = (i: number) => -112 + i * 40
const BASE = 92
const TREND = BARS.map((h, i) => [barX(i) + 17, BASE - h - 24] as const)
const PEAK = TREND[TREND.length - 1]
// A solid's side: copies of its face stepped back one unit at a time, farthest first, so the edge stays hard.
const layers = (n: number) => Array.from({ length: n }, (_, i) => n - i)

// The spreadsheet behind the lens: a thick dim board with raised cells, so only what the glass covers reads clearly.
function Sheet() {
  const board = { width: 500, height: 374, rx: 18 }
  return (
    <g transform="translate(66 52)">
      <g data-s="sheet">
        {layers(14).map((k) => <rect key={k} x={k} y={k} {...board} fill={k === 14 ? "#24405E" : "#081624"} />)}
        <rect {...board} fill="#142A42" stroke="#3E5C7C" strokeWidth={2} />
      </g>
      {Array.from({ length: 9 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => (
          <g key={`${r},${c}`} transform={`translate(${20 + c * 78} ${20 + r * 38})`}>
            <g data-s="cell">
              <rect x={2} y={4} width={70} height={28} rx={6} fill="#081727" />
              <rect width={70} height={28} rx={6} fill={r ? "#1D3752" : "#2D4B66"} />
              <rect x={10} y={11} width={22 + ((r * 7 + c * 13) % 30)} height={6} rx={3} fill="#466483" />
            </g>
          </g>
        )),
      )}
    </g>
  )
}

function Lens() {
  const { x, y, r } = LENS
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Handle, down to the left: its side first */}
      {layers(12).map((k) => (
        <g key={k} transform={`translate(${k} ${k}) rotate(130)`}>
          <rect x={r + 2} y={-15} width={40} height={30} rx={6} fill="#6F849B" />
          <rect x={r + 36} y={-27} width={142} height={54} rx={27} fill={k === 12 ? "#2C6391" : "#08203A"} />
          {[148, 162].map((d) => <rect key={d} x={r + d} y={-27} width={6} height={54} fill="#8A4B2C" />)}
        </g>
      ))}
      <g transform="rotate(130)">
        <rect x={r + 2} y={-15} width={40} height={30} rx={6} fill={mist} />
        <rect x={r + 36} y={-27} width={142} height={54} rx={27} fill="url(#rp-grip)" />
        <rect x={r + 52} y={-17} width={104} height={8} rx={4} fill="#FFFFFF" fillOpacity={0.22} />
        {[148, 162].map((d) => <rect key={d} x={r + d} y={-27} width={6} height={54} fill={copper} />)}
      </g>
      {/* The rim's side */}
      {layers(12).map((k) => <circle key={k} cx={k} cy={k} r={r} stroke={k === 12 ? "#C47D56" : "#7A3F23"} strokeWidth={20} />)}
      {/* Glass and what it shows */}
      <circle r={r - 6} fill="url(#rp-glass)" />
      <g clipPath="url(#rp-clip)">
        {/* The glass sits down inside the rim */}
        <circle cx={5} cy={6} r={r - 9} stroke="#B7C6D5" strokeWidth={6} />
        {/* Headline figures */}
        {[-80, -25, 30].map((cx, i) => (
          <g key={cx} transform={`translate(${cx} -124)`}>
            <g data-s="kpi">
              <rect x={3} y={4} width={50} height={34} rx={8} fill={i ? "#9DB0C3" : "#2C6391"} />
              <rect width={50} height={34} rx={8} fill={i ? "#FFFFFF" : ink} stroke={i ? "#A9BBCC" : ink} strokeWidth={2} />
              <rect x={9} y={9} width={22} height={5} rx={2.5} fill={i ? line : slate} />
              <rect x={9} y={20} width={32} height={7} rx={3.5} fill={i ? ink : copper} />
            </g>
          </g>
        ))}
        {[-48, -2, 44].map((gy) => <path key={gy} d={`M-128 ${gy}H128`} stroke="#B4C4D3" strokeWidth={2} strokeDasharray="4 6" />)}
        {/* The chart's floor */}
        <path d={`M-128 ${BASE}l12-10h256l-12 10z`} fill="#CBD8E4" />
        <path d={`M-128 ${BASE}h256v6h-256z`} fill={slate} />
        {BARS.map((h, i) => {
          const [left, top] = [barX(i), BASE - h]
          const peak = i === BARS.length - 1
          return (
            <g key={i} data-s="bar">
              <path d={`M${left + 26} ${top}l9-7v${h}l-9 7z`} fill={peak ? "#8F4F2F" : "#0B2540"} />
              <path d={`M${left} ${top}l9-7h26l-9 7z`} fill={peak ? "#FFD9BC" : "#6FA8D3"} />
              <rect x={left} y={top} width={26} height={h} fill={peak ? "url(#rp-peak)" : "url(#rp-bar)"} />
            </g>
          )
        })}
        <path data-s="trend" d={`M${TREND.map((p) => p.join(" ")).join("L")}`} transform="translate(0 4)" pathLength={1} strokeDasharray="1 2" stroke="#A9643F" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <path data-s="trend" d={`M${TREND.map((p) => p.join(" ")).join("L")}`} pathLength={1} strokeDasharray="1 2" stroke={copper} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {TREND.map(([px, py], i) => (
          <g key={i} data-s="point">
            <circle cx={px} cy={py} r={6} fill="#FFFFFF" stroke={i === TREND.length - 1 ? ink : copper} strokeWidth={3.5} />
          </g>
        ))}
        <g data-s="flag">
          <circle cx={PEAK[0]} cy={PEAK[1]} r={12} stroke={copper} strokeWidth={2.5} className="origin-center animate-halo [transform-box:fill-box] motion-reduce:hidden" />
        </g>
        {[[-62, 110, 124], [-44, 126, 88]].map(([bx, by, w]) => (
          <g key={by} data-s="kpi">
            <rect x={bx} y={by} width={w} height={8} rx={4} fill={line} />
          </g>
        ))}
        <path data-s="shine" data-w={2 * r} d={`M${-r - 120} ${-r}h60l-120 ${2 * r}h-60z`} fill="#FFFFFF" fillOpacity={0.45} />
      </g>
      {/* Rim */}
      <circle r={r} stroke="url(#rp-rim)" strokeWidth={20} />
      <circle r={r - 11} stroke={peach} strokeWidth={2} />
      <path d="M-128-106A166 166 0 0 1-30-163" stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={5} strokeLinecap="round" />
      <clipPath id="rp-clip"><circle r={r - 10} /></clipPath>
    </g>
  )
}

// A report card: a donut split three ways over its legend.
const SLICES = [
  { len: 46, at: 0, c: copper, side: "#A9643F" },
  { len: 28, at: 49, c: "#2C6391", side: "#143C5D" },
  { len: 17, at: 80, c: "#8FA3B8", side: "#53687F" },
]
function Donut() {
  const card = { width: 150, height: 170, rx: 18 }
  return (
    <g transform="translate(14 234)">
      {layers(11).map((k) => <rect key={k} x={k} y={k} {...card} fill={k === 11 ? "#B4C4D3" : "#6F849B"} />)}
      <rect {...card} fill="#F8FAFC" />
      {/* The donut, tipped back, with a side under its face */}
      {[...layers(10), 0].map((k) => (
        <g key={k} transform={`translate(75 ${58 + k}) scale(1 .76) rotate(-90)`}>
          <circle r={40} stroke={k ? "#B4C4D3" : mist} strokeWidth={19} />
          {SLICES.map((s, i) => (
            <circle key={s.at} data-s="slice" data-i={i} r={40} pathLength={100} stroke={k ? s.side : s.c} strokeWidth={19} strokeDasharray={`${s.len} 100`} transform={`rotate(${s.at * 3.6})`} />
          ))}
        </g>
      ))}
      {/* The mark, cut down to nine dots big enough to stay sharp */}
      <g transform="translate(75 60) scale(1 .76)" fill={ink}>
        {[-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => <circle key={`${x},${y}`} cx={x * 9} cy={y * 9} r={[4, 3, 2.2][Math.abs(x) + Math.abs(y)]} />))}
      </g>
      {SLICES.map((s, i) => (
        <g key={s.at} data-s="legend">
          <circle cx={26} cy={128 + i * 15} r={4.5} fill={s.c} />
          <rect x={39} y={125 + i * 15} width={88 - i * 20} height={6} rx={3} fill={line} />
        </g>
      ))}
    </g>
  )
}

// A corner shop on its own plinth, in isometric like the other heroes. (x, y) is the middle of its floor, and the
// translate moves hero-iso.ts's origin (330, 262) there.
export function Store({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 330} ${y - 262})`}>
      <g data-s="store">
        <Box x={-32} y={-32} z={-9} w={64} d={64} h={9} f={["#5E7690", "#3A5069", "#2A3F58"]} />
        <Box x={-21} y={-21} w={42} d={42} h={38} f={["#F8FAFC", "#F1F5F9", "#AFC0D0"]} />
        {/* Window and door on the shop front, a long window down the side */}
        <polygon points={pts([-16, 21, 5], [-3, 21, 5], [-3, 21, 19], [-16, 21, 19])} fill="#2C6391" />
        <polygon points={pts([4, 21, 0], [15, 21, 0], [15, 21, 20], [4, 21, 20])} fill={ink} />
        <polygon points={pts([21, -13, 9], [21, 11, 9], [21, 11, 23], [21, -13, 23])} fill="#2C6391" />
        <Box x={-24} y={-24} z={38} w={48} d={48} h={8} f={["#3A79A9", "#1D4A70", "#0F2F4C"]} />
        {/* Striped awning, sloping out over the front */}
        {[0, 1, 2, 3, 4].map((i) => {
          const [a, b] = [-21 + i * 8.4, -12.6 + i * 8.4]
          return (
            <g key={i}>
              <polygon points={pts([a, 21, 34], [b, 21, 34], [b, 32, 26], [a, 32, 26])} fill={i % 2 ? peach : copper} />
              <polygon points={pts([a, 32, 26], [b, 32, 26], [b, 32, 21], [a, 32, 21])} fill={i % 2 ? "#E8BE9C" : "#B9714A"} />
            </g>
          )
        })}
      </g>
    </g>
  )
}

const STORES = [
  { x: 322, y: 562 },
  { x: 440, y: 590 },
  { x: 548, y: 538 },
]
// From the top of each store's roof toward the lens's centre, ending under the rim so no gap shows.
const ROADS: { from: Pt; to: Pt }[] = STORES.map(({ x, y }) => {
  const [dx, dy] = [x - LENS.x, y - 46 - LENS.y]
  const k = (LENS.r + 2) / Math.hypot(dx, dy)
  return { from: [x, y - 46], to: [LENS.x + dx * k, LENS.y + dy * k] }
})

// The four features of the page, set round the scene, each tied to what it belongs to.
const TILES = [
  { Icon: icons.InsightsAssistantIcon, cx: 96, cy: 108, tie: "M96 146V190H180" },
  { Icon: icons.OneSystemIcon, cx: 570, cy: 72, tie: "M532 72H476V108" },
  { Icon: icons.StateSyncIcon, cx: 570, cy: 316, tie: "M570 278V236H542" },
  { Icon: icons.ReportingIcon, cx: 92, cy: 590, tie: "M130 590Q208 604 268 563" },
]

export function ReportingHeroArt() {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`

  return (
    <ReportingHeroIntro>
      <div className="relative aspect-[612/650] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="rp-rim" x1="-150" y1="-150" x2="150" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#FFD2B0" /><stop offset=".5" stopColor="#DF9770" /><stop offset="1" stopColor="#8F4F2F" /></linearGradient>
            <linearGradient id="rp-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF" /><stop offset="1" stopColor="#DCE6EF" /></linearGradient>
            <linearGradient id="rp-grip" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3A79A9" /><stop offset="1" stopColor="#0F2F4C" /></linearGradient>
            <linearGradient id="rp-bar" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3A79A9" /><stop offset="1" stopColor="#0F2F4C" /></linearGradient>
            <linearGradient id="rp-peak" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#F2B48F" /><stop offset="1" stopColor="#B9714A" /></linearGradient>
          </defs>

          <Sheet />

          {/* Live data running from each store into the lens */}
          {ROADS.map((r, i) => (
            <g key={i} data-s="road">
              <Road {...r} i={i} glow={false} />
            </g>
          ))}

          <g data-s="lens">
            <Lens />
          </g>

          {[...STORES].sort((a, b) => a.y - b.y).map((s) => <Store key={s.x} {...s} />)}

          <g data-s="donut">
            <Donut />
          </g>

          {TILES.map((t) => (
            <path key={t.tie} data-s="tie" d={t.tie} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
          ))}
        </svg>
        {/* Icon tiles: html over the art, so the icons assemble themselves as they do everywhere else */}
        {TILES.map(({ Icon, cx, cy }, i) => (
          <div key={i} data-s="tile" className="absolute" style={{ left: pct(cx - TILE / 2, FW), top: pct(cy - TILE / 2, FH), width: pct(TILE, FW) }}>
            <div className="grid aspect-square place-items-center rounded-[21%] bg-white shadow-[1px_1px_0_#6F849B,2px_2px_0_#6F849B,3px_3px_0_#6F849B,4px_4px_0_#6F849B,5px_5px_0_#6F849B,6px_6px_0_#6F849B,7px_7px_0_#B4C4D3]">
              {/* The delay starts the icon assembling just as the intro pops its tile */}
              <Icon className="h-auto w-[68%] text-navy-900 [stroke-width:2.25]" delay={2.7 + i * 0.12} />
            </div>
          </div>
        ))}
      </div>
    </ReportingHeroIntro>
  )
}

// ── Call-to-action art: "turn data into decisions". Someone starts on a pile of spreadsheets, hops up the rising bars
// and plants a flag on the tallest, and the decision card gets its tick. Wordless, like the hero.
// Drawn in its finished state. reporting-hero-intro.tsx builds the scene and then runs the climb.
const CTA_W = 480
const CTA_H = 408
// Where the iso origin lands in the art. hero-iso.ts has its own at (330, 262).
const CTA_O = [262, 258] as const
const iso = (x: number, y: number, z = 0) => [CTA_O[0] + (x - y) * 0.866, CTA_O[1] + (x + y) * 0.5 - z] as const

// Shortest and nearest first. They step back along y, which on screen is up and to the right.
const STEPS = [34, 58, 86, 118, 156].map((h, i) => ({ h, y: 100 - i * 50 }))
const SIDE = 36
const BLUE = ["#5C97C4", "#2C6391", "#1F4C73"] as const
const COPPER = ["#F2B48F", "#C47D56", "#A9643F"] as const
// Where the climber lands: on the spreadsheets, then the top of each bar.
const SPOTS = [iso(0, 170, 8), ...STEPS.map((s) => iso(0, s.y + SIDE / 2, s.h))]
const TOP = SPOTS[SPOTS.length - 1]
const SHEETS = ["#B9C7D6", "#F8FAFC"]
const SPARKS_UP = [-170, -140, -112, -84, -56, -28, -4].map((a, i) => {
  const rad = (a * Math.PI) / 180
  const d = i % 2 ? 62 : 42
  return { dx: Math.round(Math.cos(rad) * d), dy: Math.round(Math.sin(rad) * d), r: i % 3 ? 2.6 : 4 }
})

export function ReportingCtaArt() {
  return (
    <ReportingCtaIntro>
      <svg viewBox={`0 0 ${CTA_W} ${CTA_H}`} className="block h-auto w-full overflow-visible" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="rp-cta-shadow"><stop stopColor="#030A13" stopOpacity=".75" /><stop offset="1" stopColor="#030A13" stopOpacity="0" /></radialGradient>
        </defs>

        {/* The mark printed across the floor, in place of the section's usual bloom */}
        <g data-s="floor" transform="matrix(.866 .5 -.866 .5 240 262)" fill="#F2B48F" fillOpacity={0.24}>
          <Mark r={258} gap={23} dot={5} />
        </g>
        <ellipse data-s="shadow" cx={236} cy={352} rx={210} ry={52} fill="url(#rp-cta-shadow)" />

        {/* The slab, the bars and the spreadsheets, in iso units */}
        <g data-s="slab">
          <g transform={`translate(${CTA_O[0] - 330} ${CTA_O[1] - 262})`}>
            <Box x={-44} y={-122} z={-14} w={88} d={327} h={14} f={["#143C5D", "#0A2138", "#071829"]} />
            <polyline points={pts([-44, 205, -7], [44, 205, -7], [44, -122, -7])} stroke={copper} strokeWidth={2} strokeOpacity={0.8} />
            {/* Back to front, so the nearer bars cover the farther ones */}
            {[...STEPS].reverse().map((s, i) => (
              <g key={s.y} data-s="bar">
                <Box x={-SIDE / 2} y={s.y} w={SIDE} d={SIDE} h={s.h} f={i ? BLUE : COPPER} />
                <polygon data-s="cap" points={pts([-18, s.y, s.h], [18, s.y, s.h], [18, s.y + SIDE, s.h], [-18, s.y + SIDE, s.h])} fill={i ? copper : peach} />
              </g>
            ))}
            <g data-s="pile">
              {SHEETS.map((c, i) => (
                <Box key={c} x={-32 + i * 3} y={142 + i * 3} z={i * 4} w={60} d={52} h={4} f={[c, "#8FA3B8", "#6F849B"]} />
              ))}
              <g transform={floorM(-29, 145, 8)}>
                <rect x={5} y={5} width={50} height={7} rx={2} fill="#2C6391" />
                <path d="M5 20h50M5 29h50M5 38h50M5 47h50M22 14v33M39 14v33" stroke={line} strokeWidth={1.5} />
              </g>
            </g>
          </g>
        </g>

        {/* Loose cells lifting off the pile */}
        {[[52, 300, -14], [84, 262, 10], [38, 254, 22]].map(([x, y, turn]) => (
          <g key={x} data-s="scrap">
            <g data-s="bob">
              <g transform={`translate(${x} ${y}) rotate(${turn})`}>
                <rect x={-17} y={-8} width={34} height={16} rx={4} fill="#FFFFFF" fillOpacity={0.14} />
                <rect x={-10} y={-2.5} width={19} height={5} rx={2.5} fill="#FFFFFF" fillOpacity={0.35} />
              </g>
            </g>
          </g>
        ))}

        {/* The way up */}
        {SPOTS.slice(1).map(([x, y], i) => {
          const [fx, fy] = SPOTS[i]
          return <path key={x} data-s="hop" d={`M${fx} ${fy}Q${(fx + x) / 2} ${Math.min(fy, y) - 40} ${x} ${y}`} stroke={peach} strokeWidth={3.5} strokeLinecap="round" strokeDasharray="0 9" strokeOpacity={0.8} />
        })}

        <g transform={`translate(${TOP[0] + 9} ${TOP[1] - 3})`}>
          <g data-s="flag">
            <path d="M0 0v-54" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" />
            <path d="M2-54l32 10-32 11z" fill={copper} />
          </g>
        </g>
        {SPARKS_UP.map((s, i) => (
          <circle key={i} data-s="burst" data-dx={s.dx} data-dy={s.dy} cx={TOP[0] + 12} cy={TOP[1] - 46} r={s.r} fill={i % 2 ? peach : copper} opacity={0} />
        ))}

        <g transform={`translate(${TOP[0] - 6} ${TOP[1]})`}>
          <g data-s="climber" data-spots={SPOTS.map(([x, y]) => `${(x - TOP[0]).toFixed(1)},${(y - TOP[1]).toFixed(1)}`).join(" ")}>
            <g data-s="climber-in">
              <ellipse rx={11} ry={4.5} fill="#030A13" fillOpacity={0.35} />
              <path d="M-8 0v-13a8 8 0 0 1 16 0V0a8 3 0 0 1-16 0z" fill="#FFFFFF" />
              <path d="M6-14l9-8" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
              <circle cy={-29} r={7} fill={peach} />
            </g>
          </g>
        </g>

        {/* The decision: ticked once the flag is up */}
        <path data-s="tie" d="M184 92Q240 34 304 40" stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
        <g transform="translate(16 58)">
          <g data-s="decide">
            <g data-s="bob">
              <rect y={6} width={168} height={96} rx={16} fill="#030A13" fillOpacity={0.35} />
              <rect width={168} height={96} rx={16} fill="#FFFFFF" />
              <circle cx={30} cy={29} r={16} fill={ink} />
              <path d="M26 33c0-3-4-4-4-9a8 8 0 0 1 16 0c0 5-4 6-4 9zM27 37.5h6" stroke={copper} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
              <rect x={56} y={19} width={92} height={8} rx={4} fill={ink} />
              <rect x={56} y={33} width={62} height={6} rx={3} fill={line} />
              <rect x={14} y={58} width={90} height={26} rx={9} fill={mist} />
              <rect x={112} y={58} width={42} height={26} rx={9} fill={mist} />
              <rect x={123} y={68.5} width={20} height={5} rx={2.5} fill={line} />
              <g data-s="ok">
                <rect x={14} y={58} width={90} height={26} rx={9} fill={copper} />
                <path d="M50 71.5l6 6 12-12" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <circle data-s="press" cx={59} cy={71} r={24} stroke={copper} strokeWidth={2.5} opacity={0} />
            </g>
          </g>
        </g>

        {/* Growth, ticking up */}
        <g transform="translate(346 268)">
          <g data-s="growth">
            <g data-s="bob">
              <rect y={6} width={126} height={86} rx={16} fill="#030A13" fillOpacity={0.35} />
              <rect width={126} height={86} rx={16} fill="#FFFFFF" />
              <g data-s="rise">
                <circle cx={26} cy={26} r={14} fill={copper} />
                <path d="M26 33V19M20 25l6-6 6 6" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <rect x={49} y={17} width={62} height={8} rx={4} fill={ink} />
              <rect x={49} y={31} width={40} height={6} rx={3} fill={line} />
              <path data-s="spark-line" d="M15 71L35 62 54 67 74 55 92 59 111 46" pathLength={1} strokeDasharray="1 2" stroke={copper} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </g>
      </svg>
    </ReportingCtaIntro>
  )
}
