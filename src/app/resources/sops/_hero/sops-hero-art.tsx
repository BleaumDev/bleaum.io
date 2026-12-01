import * as icons from "@/components/icons/product-icons"
import { Mark } from "@/components/views/hero-animation/hero-scene"
import { IconTiles, layers } from "@/components/views/hero-animation/hero-parts"
import { Store } from "@/components/views/hero-animation/hero-parts"
import { SopsHeroIntro } from "./sops-hero-intro"

// SOPs hero art: "built for clarity, scalability, and success". A thick clipboard whose checklist a pencil ticks off,
// step by step, until it is sealed. Below it the road runs from the first shop to several. Wordless: the steps are bars,
// so it adds no copy. Its own silhouette: not the open box, jigsaw, platform, tablet, web store, megaphone, card
// terminal, city slab, magnifying glass, shield, stock rack, magazine or coin.
// Crisp, with solid sides and no soft shadows or glows, like the other heroes.
// On load the scene builds itself: sops-hero-intro.tsx animates the data-s hooks (keep them off elements that have
// their own transform attribute or CSS animation).
const FW = 612
const FH = 560

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const mist = "#EAF0F6"
const line = "#C9D5E1"

const BOARD = { x: 174, y: 62, width: 264, height: 396, rx: 24 }
const THICK = 18
const BOX = { x: 229, y: 192, step: 44 } // the middle of the first tick box, and the gap down to the next
const ROWS = [
  [128, 92],
  [112, 74],
  [136, 100],
  [104, 86],
  [122, 68],
]
const REST = [394, 392] as const // where the pencil's tip waits between rounds

function Clipboard() {
  return (
    <g data-s="board">
      {layers(THICK).map((k) => <rect key={k} {...BOARD} x={BOARD.x + k * 0.8} y={BOARD.y + k} fill={k === THICK ? "#C47D56" : "#7A3F23"} />)}
      <rect {...BOARD} fill="url(#sp-board)" stroke={peach} strokeWidth={2} />
      {/* The sheets on it */}
      {[6, 3].map((k) => <rect key={k} x={194 + k} y={104 + k} width={224} height={334} rx={10} fill={k === 6 ? "#9DB0C3" : "#DCE4EC"} />)}
      <rect x={194} y={104} width={224} height={334} rx={10} fill="#FFFFFF" />
      <rect x={216} y={134} width={118} height={13} rx={6.5} fill={ink} />
      <rect x={216} y={155} width={78} height={7} rx={3.5} fill={line} />
      {ROWS.map(([a, b], i) => (
        <g key={i} data-s="row">
          <rect x={BOX.x - 13} y={BOX.y - 13 + i * BOX.step} width={26} height={26} rx={7} fill={mist} stroke="#8FA3B8" strokeWidth={2} />
          <rect x={256} y={BOX.y - 10 + i * BOX.step} width={a} height={8} rx={4} fill="#2C6391" />
          <rect x={256} y={BOX.y + 4 + i * BOX.step} width={b} height={6} rx={3} fill={line} />
        </g>
      ))}
      <rect x={216} y={408} width={150} height={11} rx={5.5} fill={mist} />
      <rect data-s="progress" x={216} y={408} width={150} height={11} rx={5.5} fill={copper} />
    </g>
  )
}

// The metal clip holding the sheets.
const Clip = () => (
  <g data-s="clip">
    {layers(8).map((k) => <rect key={k} x={250 + k * 0.8} y={70 + k} width={112} height={48} rx={12} fill="#53687F" />)}
    <rect x={250} y={70} width={112} height={48} rx={12} fill="url(#sp-clip)" />
    {layers(8).map((k) => <circle key={k} cx={306 + k * 0.8} cy={66 + k} r={24} fill="#53687F" />)}
    <circle cx={306} cy={66} r={24} fill="url(#sp-clip)" />
    <circle cx={306} cy={60} r={9} fill={ink} />
    <rect x={266} y={96} width={80} height={9} rx={4.5} fill="#8FA3B8" />
  </g>
)

// The ticks, over the sheets so they can be drawn one at a time. Each knows where the pencil goes to draw it.
const Ticks = () => (
  <>
    {ROWS.map((_, i) => (
      <path
        key={i}
        data-s="tick"
        data-x={BOX.x - REST[0]}
        data-y={BOX.y + i * BOX.step - REST[1]}
        d={`M${BOX.x - 8} ${BOX.y + i * BOX.step}l6 7 12-15`}
        pathLength={1}
        strokeDasharray="1 2"
        stroke={copper}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ))}
  </>
)

// A pencil, its point at the origin of the "pencil" group.
const Pencil = () => (
  <g transform={`translate(${REST[0]} ${REST[1]})`}>
    <g data-s="pencil">
      <g transform="rotate(-48)">
        {layers(6).map((k) => <rect key={k} x={24} y={-9 + k} width={102} height={18} rx={4} fill="#143C5D" />)}
        <path d="M0 0L24-9V9z" fill={peach} />
        <path d="M0 0l9-3.4v6.8z" fill={ink} />
        <rect x={24} y={-9} width={80} height={18} fill="#2C6391" />
        <rect x={24} y={-9} width={80} height={6} fill="#5C97C4" />
        <rect x={104} y={-10} width={11} height={20} fill={line} />
        <rect x={115} y={-9} width={16} height={18} rx={6} fill={copper} />
      </g>
    </g>
  </g>
)

// The seal that goes on once every step is done.
const Seal = () => (
  <g transform="translate(424 424)">
    <g data-s="seal">
      <path d="M-18 18l-9 40 15-9 10 13 6-36z" fill="#2C6391" />
      <path d="M18 18l9 40-15-9-10 13-6-36z" fill="#1D4A70" />
      <path d={`M${Array.from({ length: 28 }, (_, i) => {
        const [a, r] = [(i * Math.PI) / 14, i % 2 ? 34 : 39]
        return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`
      }).join("L")}z`} fill={copper} />
      <circle r={27} fill={ink} />
      <path d="M-12 0l8 9 16-18" stroke="#FFFFFF" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <circle data-s="stamp-ring" r={39} stroke={peach} strokeWidth={3} opacity={0} />
  </g>
)

// A shop drawn at `size`, standing on (x, y).
const Shop = ({ x, y, size, hook }: { x: number; y: number; size: number; hook: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size}) translate(${-x} ${-y})`}>
    <g data-s={hook}>
      <Store x={x} y={y} />
    </g>
  </g>
)
// Back first, so the nearer shops cover the farther ones.
const MANY = [
  { x: 548, y: 458, size: 0.68 },
  { x: 476, y: 506, size: 0.78 },
  { x: 560, y: 528, size: 0.7 },
]

// The three featured guides (getting started, everyday operations, growth) and the first topic, compliance.
const TILES = [
  { Icon: icons.SetupIcon, cx: 86, cy: 104, tie: "M124 104Q154 106 174 126" },
  { Icon: icons.WorkflowIcon, cx: 534, cy: 108, tie: "M496 108Q468 110 448 130" },
  { Icon: icons.ComplianceIcon, cx: 70, cy: 270, tie: "M108 270H174" },
  { Icon: icons.BoostIcon, cx: 542, cy: 270, tie: "M504 270H452" },
]

export function SopsHeroArt() {
  return (
    <SopsHeroIntro>
      <div className="relative aspect-[612/560] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="sp-board" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F2B48F" /><stop offset=".55" stopColor="#DF9770" /><stop offset="1" stopColor="#B9714A" /></linearGradient>
            <linearGradient id="sp-clip" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFFFFF" /><stop offset="1" stopColor="#B7C6D5" /></linearGradient>
          </defs>

          {/* The mark printed across the floor */}
          <g data-s="floor" transform="matrix(.866,.5,-.866,.5,306,430)" fill={peach} fillOpacity={0.22}>
            <Mark r={204} gap={23} dot={4.6} />
          </g>
          {TILES.map((t) => (
            <path key={t.tie} data-s="tie" d={t.tie} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
          ))}
          {/* From the first shop on to many */}
          <path data-s="road" d="M142 504Q292 578 434 516" stroke={peach} strokeWidth={4} strokeLinecap="round" strokeDasharray="0 11" />
          <path data-s="road" d="M142 504Q292 578 434 516" pathLength={100} stroke={copper} strokeWidth={9} strokeLinecap="round" strokeDasharray="0 100" className="animate-packet motion-reduce:hidden" />

          <Clipboard />
          <Clip />
          <Ticks />
          <Shop x={92} y={492} size={1.08} hook="first" />
          {MANY.map((s) => <Shop key={s.x} {...s} hook="many" />)}
          <Seal />
          <Pencil />
        </svg>
        <IconTiles tiles={TILES} width={FW} height={FH} delay={2.5} />
      </div>
    </SopsHeroIntro>
  )
}
