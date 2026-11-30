import * as icons from "@/components/icons/product-icons"
import { ComplianceHeroIntro } from "./compliance-hero-intro"
import { Mark } from "./hero-animation/hero-scene"
import { Store } from "./reporting-hero-art"

// Compliance hero art: "compliance that runs in the background". Gears turn behind a big shield. Under it a conveyor
// carries each record out of the store, through the checkpoint (grey going in, ticked coming out) and into the state's
// building. A purchase-limit gauge and a QR label float beside it. Wordless, so it adds no copy. Its own silhouette:
// not the open box, platform, tablet, web store, megaphone, card terminal, city slab or magnifying glass.
// Crisp and a little 3D, like the other heroes: solid sides, no soft shadows or glows.
// On load the scene builds itself: compliance-hero-intro.tsx animates the data-s hooks (keep them off elements that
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

// A solid's side: copies of its face stepped back one unit at a time, farthest first, so the edge stays hard.
export const layers = (n: number) => Array.from({ length: n }, (_, i) => n - i)

// A gear with `n` teeth, turned so it starts at `turn` degrees. n divides by 4, so the spin stays centred.
const gearPath = (n: number, outer: number, inner: number, turn: number) =>
  `M${Array.from({ length: n }, (_, i) =>
    ([[0, inner], [0.15, outer], [0.45, outer], [0.6, inner]] as const).map(([f, r]) => {
      const a = ((turn + ((i + f) * 360) / n) * Math.PI) / 180
      return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`
    }).join("L"),
  ).join("L")}z`

// The two mesh: A has a tooth, and B a gap, on the line between them (-9°). Periods follow the tooth counts.
const GEARS = [
  { x: 186, y: 172, n: 16, outer: 122, inner: 104, turn: -9 - 0.3 * 22.5, face: "#24466A", side: "#10263D", spin: "[animation-duration:32s]" },
  { x: 381, y: 141, n: 12, outer: 94, inner: 76, turn: 171 - 0.8 * 30, face: "#C47D56", side: "#7A3F23", spin: "[animation-duration:24s] [animation-direction:reverse]" },
]
const spinning = "origin-center animate-spin [transform-box:fill-box] motion-reduce:animate-none"

function Gear({ x, y, n, outer, inner, turn, face, side, spin }: (typeof GEARS)[number]) {
  const d = gearPath(n, outer, inner, turn)
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-s="gear">
        {/* Each layer turns by itself, so the side stays down and to the right */}
        {[...layers(11), 0].map((k) => (
          <g key={k} transform={`translate(${k} ${k})`}>
            <path d={d} fill={k ? side : face} className={`${spinning} ${spin}`} />
          </g>
        ))}
        <circle r={inner * 0.72} stroke={side} strokeWidth={5} />
        <g className={`${spinning} ${spin}`}>
          <circle r={inner * 0.72} stroke="none" />
          {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={inner * 0.5} r={inner * 0.12} fill={side} transform={`rotate(${a})`} />)}
        </g>
        <circle r={inner * 0.2} fill={mist} stroke={side} strokeWidth={7} />
      </g>
    </g>
  )
}

const SHIELD = "M0-170L130-122V-6C130 82 76 136 0 170C-76 136-130 82-130-6V-122Z"
const CHECK = "M-60-6L-18 36L66-52"

function Shield() {
  return (
    <g transform="translate(306 262)">
      <g data-s="wave-box">
        {[0, 1].map((i) => <path key={i} data-s="wave" d={SHIELD} stroke={copper} strokeWidth={3} opacity={0} />)}
      </g>
      <g data-s="shield">
        {layers(16).map((k) => (
          <path key={k} d={SHIELD} transform={`translate(${k} ${k * 0.8})`} fill={k === 16 ? "#C47D56" : "#7A3F23"} stroke={k === 16 ? "#C47D56" : "#7A3F23"} strokeWidth={12} strokeLinejoin="round" />
        ))}
        <path d={SHIELD} fill="#FFFFFF" stroke="url(#cm-rim)" strokeWidth={12} strokeLinejoin="round" />
        <g transform="scale(.86)">
          <path d={SHIELD} fill="url(#cm-face)" stroke={peach} strokeWidth={2.5} />
          <g clipPath="url(#cm-clip)">
            <g data-s="dots" fill="#7FB0D6" fillOpacity={0.22}>
              <Mark r={150} gap={22} dot={5} />
            </g>
            <path data-s="shine" d="M-250-180h60l-120 360h-60z" fill="#FFFFFF" fillOpacity={0.3} />
          </g>
        </g>
        {/* The big tick, with its side */}
        {[...layers(9), 0].map((k) => (
          <path key={k} data-s="check" d={CHECK} transform={`translate(${k} ${k})`} pathLength={1} strokeDasharray="1 2" stroke={k ? "#8F4F2F" : "url(#cm-rim)"} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        ))}
        <path data-s="check" d={CHECK} transform="translate(-2 -7)" pathLength={1} strokeDasharray="1 2" stroke={peach} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-114-114L-12-152" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />
        <clipPath id="cm-clip"><path d={SHIELD} /></clipPath>
      </g>
    </g>
  )
}

// ── The conveyor ──
// Records move right by one PITCH and repeat. The grey set shows left of the checkpoint and the ticked set right of it,
// so each record is ticked as it passes through.
const PITCH = 104 // compliance-hero-intro.tsx has the same number
const GATE = 306
const SLOTS = [-1, 0, 1, 2, 3, 4, 5].map((i) => 76 + i * PITCH)

function Slip({ x, done }: { x: number; done: boolean }) {
  const box = { width: 52, height: 62, rx: 8 }
  return (
    <g transform={`translate(${x} 450)`}>
      {layers(7).map((k) => <rect key={k} x={k} y={-k * 0.7} {...box} fill={done ? "#8FA3B8" : "#3A5069"} />)}
      <rect {...box} fill={done ? "#FFFFFF" : "#8FA3B8"} />
      <rect x={9} y={10} width={34} height={6} rx={3} fill={done ? ink : slate} />
      <rect x={9} y={22} width={24} height={5} rx={2.5} fill={done ? line : "#B4C4D3"} />
      {done ? (
        <>
          <circle cx={26} cy={44} r={12} fill={copper} />
          <path d="M20.5 44l4 4 7.5-8" stroke="#FFFFFF" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <rect x={9} y={32} width={30} height={5} rx={2.5} fill="#B4C4D3" />
          <circle cx={26} cy={48} r={7} stroke={slate} strokeWidth={2.5} strokeDasharray="3 4" />
        </>
      )}
    </g>
  )
}

function Belt() {
  return (
    <g data-s="belt">
      <path d="M62 520l18-18h488l-18 18z" fill="#2C4A6B" />
      <rect x={62} y={520} width={488} height={34} fill="#0F2740" />
      <path d="M550 520l18-18v34l-18 18z" fill="#081727" />
      <path d="M62 521h488" stroke="#5E83A8" strokeWidth={2} />
      <path d="M62 553h488" stroke={copper} strokeWidth={3} />
      {[88, 150, 212, 274, 336, 398, 460, 522].map((x) => (
        <g key={x} transform={`translate(${x} 537)`}>
          <circle r={11} fill="#8FA3B8" />
          <g className={`${spinning} [animation-duration:2.4s]`}>
            <circle r={9} stroke={mist} strokeWidth={2} />
            <path d="M-9 0H9M0-9V9" stroke={slate} strokeWidth={2.5} />
          </g>
          <circle r={3} fill={ink} />
        </g>
      ))}
      {[false, true].map((done) => (
        <g key={String(done)} {...(done ? { clipPath: "url(#cm-out)" } : { mask: "url(#cm-in)" })}>
          <g data-s="stream">
            {SLOTS.map((x) => <Slip key={x} x={x} done={done} />)}
          </g>
        </g>
      ))}
      {/* Records fade in as they leave the store, so none pokes out over its roof */}
      <linearGradient id="cm-fade" x1={104} y1={0} x2={142} y2={0} gradientUnits="userSpaceOnUse"><stop stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient>
      <mask id="cm-in" maskUnits="userSpaceOnUse" x={104} y={420} width={GATE - 104} height={100}><rect x={104} y={420} width={GATE - 104} height={100} fill="url(#cm-fade)" /></mask>
      <clipPath id="cm-out"><rect x={GATE} y={420} width={548 - GATE} height={100} /></clipPath>
    </g>
  )
}

// The checkpoint: a solid scanner hanging from the shield's tip, down across the belt.
function Gate() {
  return (
    <g transform={`translate(${GATE} 0)`}>
      <g data-s="gate">
        <path d="M-13 434h26v92h-26z" fill="#C47D56" />
        <path d="M13 434l8-7v92l-8 7z" fill="#7A3F23" />
        <rect x={-4} y={450} width={8} height={68} rx={4} fill={ink} />
        <path d="M0 454v60" stroke={peach} strokeWidth={4} strokeLinecap="round" className="animate-pulse motion-reduce:animate-none" />
        <path d="M-34 424l10-9h68l-10 9z" fill="#FFD9BC" />
        <path d="M34 424l10-9v20l-10 9z" fill="#7A3F23" />
        <rect x={-34} y={424} width={68} height={20} rx={3} fill="url(#cm-rim)" />
        {[-14, 0, 14].map((x) => <circle key={x} cx={x} cy={434} r={3.5} fill={ink} />)}
      </g>
    </g>
  )
}

// Where the records end up: the state's building, columns under a pediment.
function Agency() {
  return (
    <g transform="translate(494 566)">
      <g data-s="agency">
        <path d="M-6 0l12-10h108l-12 10z" fill="#9DB0C3" />
        <path d="M102 0l12-10v10L102 10z" fill="#3A5069" />
        <rect x={-6} width={108} height={10} fill="#6F849B" />
        <path d="M96-12l12-10v22L96 0z" fill="#3A5069" />
        <rect y={-12} width={96} height={12} fill={line} />
        <path d="M91-76l12-10v64l-12 10z" fill="#6F849B" />
        <rect x={5} y={-76} width={86} height={64} fill="#1D3752" />
        {[9, 31, 53, 75].map((x) => (
          <g key={x}>
            <rect x={x} y={-76} width={12} height={64} fill="#F8FAFC" />
            <rect x={x + 8} y={-76} width={4} height={64} fill="#B4C4D3" />
          </g>
        ))}
        <path d="M96-90l12-10v14L96-76z" fill="#6F849B" />
        <rect y={-90} width={96} height={14} fill="#F8FAFC" />
        <path d="M48-124l12-10 48 34-12 10z" fill="#2C6391" />
        <path d="M-4-90L48-124l52 34z" fill="#EAF0F6" />
        <circle cx={48} cy={-102} r={7} fill={copper} />
      </g>
    </g>
  )
}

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

// The purchase limit: the dial fills and the needle stops short of the limit mark.
function Gauge() {
  const arc = "M-48 0A48 48 0 0 1 48 0"
  return (
    <g transform="translate(10 260)">
      <g data-s="gauge">
        <Slab w={134} h={134} />
        <g transform="translate(67 76)">
          <path d={arc} stroke={line} strokeWidth={15} />
          <path data-s="dial" d={arc} pathLength={100} strokeDasharray="68 200" stroke={copper} strokeWidth={15} />
          {/* The limit, at 82% */}
          <path d="M31.6-21.1L52.4-35" stroke={ink} strokeWidth={5} strokeLinecap="round" />
          <path data-s="needle" d="M-4.2-2.7L19.1-30.5L4.2 2.7z" fill={ink} />
          <circle r={8} fill={ink} />
          <circle r={3} fill={copper} />
        </g>
        <rect x={20} y={96} width={94} height={7} rx={3.5} fill={ink} />
        <rect x={34} y={111} width={66} height={6} rx={3} fill={line} />
      </g>
    </g>
  )
}

// A product label: header, QR code and the scan line reading it.
const FINDERS = [[0, 0], [6, 0], [0, 6]]
const MODULES = "3,0 4,1 3,2 0,3 2,3 4,3 6,3 8,3 1,4 3,4 5,4 7,4 4,5 6,5 8,5 3,6 5,6 7,6 4,7 8,7 3,8 6,8 7,8".split(" ").map((m) => m.split(",").map(Number))
function Label() {
  return (
    <g transform="translate(462 232)">
      <g data-s="label">
        <Slab w={132} h={170} />
        <rect x={12} y={12} width={108} height={30} rx={8} fill={ink} />
        <circle cx={27} cy={27} r={7} fill={copper} />
        <rect x={41} y={20} width={64} height={6} rx={3} fill="#FFFFFF" />
        <rect x={41} y={31} width={42} height={4} rx={2} fill={slate} />
        <g transform="translate(30 52)">
          {FINDERS.map(([x, y]) => (
            <g key={`${x},${y}`} data-s="cell">
              <rect x={x * 8 + 2} y={y * 8 + 2} width={20} height={20} rx={3} stroke={ink} strokeWidth={4} />
              <rect x={x * 8 + 8} y={y * 8 + 8} width={8} height={8} fill={ink} />
            </g>
          ))}
          {MODULES.map(([x, y]) => <rect key={`${x},${y}`} data-s="cell" x={x * 8} y={y * 8} width={7} height={7} rx={1} fill={ink} />)}
          <path data-s="scanline" d="M-8 36H80" stroke={copper} strokeWidth={4} strokeLinecap="round" />
        </g>
        {[0, 5, 9, 16, 20, 27, 33, 37, 44, 48, 55, 61, 66, 73, 77, 84, 90].map((x, i) => <rect key={x} x={19 + x} y={136} width={i % 3 ? 2.5 : 4} height={22} fill={ink} />)}
      </g>
    </g>
  )
}

// Features of the page, set round the scene.
const TILES = [
  { Icon: icons.StateSyncIcon, cx: 62, cy: 100, tie: "M101 100H150Q184 108 192 140" },
  { Icon: icons.NotificationsIcon, cx: 548, cy: 90, tie: "M509 90H466Q430 98 422 136" },
  { Icon: icons.LockIcon, cx: 206, cy: 610, tie: "M206 570V560" },
  { Icon: icons.IntegrationsIcon, cx: 406, cy: 610, tie: "M406 570V560" },
]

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

export function ComplianceHeroArt() {
  return (
    <ComplianceHeroIntro>
      <div className="relative aspect-[612/650] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="cm-rim" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFD2B0" /><stop offset=".5" stopColor="#DF9770" /><stop offset="1" stopColor="#A9643F" /></linearGradient>
            <linearGradient id="cm-face" x1="0" y1="0" x2=".6" y2="1"><stop stopColor="#2C6391" /><stop offset="1" stopColor="#0B2540" /></linearGradient>
          </defs>

          {GEARS.map((g) => <Gear key={g.n} {...g} />)}
          {TILES.map((t) => (
            <path key={t.tie} data-s="tie" d={t.tie} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
          ))}
          <Shield />
          <Belt />
          <Gate />
          <Store x={64} y={540} />
          <Agency />
          <Gauge />
          <Label />
        </svg>
        <IconTiles tiles={TILES} width={FW} height={FH} delay={2.5} />
      </div>
    </ComplianceHeroIntro>
  )
}
