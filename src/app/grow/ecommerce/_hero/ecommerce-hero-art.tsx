import type { ComponentType, ReactNode } from "react"
import * as icons from "@/components/icons/product-icons"
import { Box, Mark, Parcel } from "@/components/views/hero-animation/hero-scene"
import { P, floorM, pts, rightM } from "@/components/views/hero-animation/hero-iso"
import { EcommerceHeroIntro } from "./ecommerce-hero-intro"
import { Road } from "@/components/views/hero-animation/hero-parts"

// Ecommerce hero art: "your brand, web and app". An upright web storefront under a striped awning, with the branded
// phone app standing in front of it. On the phone an item is tapped and flies into the cart, over and over. Copper
// packets run between the store and POS, payments and delivery; search and loyalty float off the web store.
// Wordless, so it adds no copy. Deliberately not the open box (Home, Integrations) or the platform (Industries).
// On load the scene builds itself: ecommerce-hero-intro.tsx animates the data-s hooks (keep them off elements that
// have their own transform attribute or CSS animation).
// Scene units (hero-iso.ts): x runs right-down, y left-down, z up.
const X0 = 66
const Y0 = -116
const FW = 612
const FH = 690
const TILE = 78

const WEB = { x: -170, y: 0, z: 18, w: 300, h: 248, t: 14 }
const APP = { x: 178, y: 132, z: 4, w: 132, h: 262, t: 16 }

const ink = "#0B1E31"
const copper = "#DF9770"
const mist = "#EAF0F6"
const line = "#C9D5E1"

// An upright rounded slab facing down-left. Children are drawn flat on its front: origin top-left, y down.
type SlabProps = { x: number; y: number; z: number; w: number; h: number; t: number; r: number; side: string; face: string; shine?: string; children?: ReactNode }
function Slab({ x, y, z, w, h, t, r, side, face, shine, children }: SlabProps) {
  return (
    <g>
      {Array.from({ length: t }, (_, i) => (
        <rect key={i} transform={rightM(x, y - t + i, z + h)} width={w} height={h} rx={r} fill={side} />
      ))}
      <g transform={rightM(x, y, z + h)}>
        <rect width={w} height={h} rx={r} fill={face} />
        {children}
        {shine && (
          <>
            <clipPath id={shine}><rect width={w} height={h} rx={r} /></clipPath>
            <g clipPath={`url(#${shine})`}>
              <path data-s="shine" data-w={w} d={`M-100 0h60l-60 ${h}h-60z`} fill="#F2B48F" fillOpacity={0.42} />
            </g>
          </>
        )}
      </g>
    </g>
  )
}

// Four kinds of goods in a 40 x 36 box: tote bag, t-shirt, bottle, headphones.
const GOODS = [
  <g key="bag">
    <path d="M14 13V9a6 6 0 0 1 12 0v4" stroke={ink} strokeWidth={2.4} />
    <path d="M8 13h24l2 21H6z" fill={copper} />
    <circle cx={20} cy={23} r={3.5} fill="#FFE2C6" />
  </g>,
  <g key="shirt">
    <path d="M13 4q7 6 14 0l10 6-4 9-4-2v17H11V17l-4 2-4-9z" fill="#2C6391" />
    <path d="M16 22h8" stroke="#FFE2C6" strokeWidth={2.4} strokeLinecap="round" />
  </g>,
  <g key="bottle">
    <rect x={15} y={2} width={10} height={7} rx={1.5} fill={ink} />
    <path d="M16 9h8v3c4 2 6 3 6 8v12a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V20c0-5 2-6 6-8z" fill="#F2B48F" />
    <rect x={10} y={21} width={20} height={9} fill="#FFFFFF" />
  </g>,
  <g key="phones">
    <path d="M8 24v-5a12 12 0 0 1 24 0v5" stroke={ink} strokeWidth={3} />
    <rect x={5} y={20} width={9} height={14} rx={4} fill={copper} />
    <rect x={26} y={20} width={9} height={14} rx={4} fill={copper} />
  </g>,
]

const Bar = ({ x, y, w, h = 4, fill = line }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
)

const Plus = ({ x, y, r = 6.5 }: { x: number; y: number; r?: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={copper} />
    <path d={`M${x - r / 2} ${y}h${r}M${x} ${y - r / 2}v${r}`} stroke={ink} strokeWidth={1.7} strokeLinecap="round" />
  </>
)

function Card({ x, y, w, h, i, hook }: { x: number; y: number; w: number; h: number; i: number; hook: string }) {
  return (
    <g data-s={hook}>
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={7} fill="#FFFFFF" stroke={mist} strokeWidth={1.5} />
      <rect x={4} y={4} width={w - 8} height={h - 26} rx={5} fill={mist} />
      <g transform={`translate(${w / 2 - 17} ${(h - 18) / 2 - 15}) scale(.85)`}>{GOODS[i]}</g>
      <Bar x={7} y={h - 17} w={w * 0.5} />
      <Bar x={7} y={h - 10} w={w * 0.3} fill={ink} />
      <Plus x={w - 12} y={h - 11} />
    </g>
    </g>
  )
}

// The web store: address bar with a search, shop header, campaign banner, product row.
function WebStore() {
  return (
    <Slab {...WEB} r={14} side="#8FA3B8" face="#F8FAFC" shine="ec-shine-web">
      {/* The top 24 units sit under the awning */}
      <g transform="translate(0 24)">
        <g data-s="ui">
          <rect y={30} width={WEB.w} height={22} fill={mist} />
          {[14, 25, 36].map((x) => <circle key={x} cx={x} cy={41} r={3.4} fill={line} />)}
          <rect x={52} y={33} width={196} height={16} rx={8} fill="#FFFFFF" />
          <circle cx={63} cy={40.5} r={3.4} stroke={copper} strokeWidth={1.8} />
          <path d="M65.5 43l3 3" stroke={copper} strokeWidth={1.8} strokeLinecap="round" />
          <rect x={76} y={39} width={112} height={4.5} rx={2.25} fill="#8FA3B8" className="origin-left animate-typing [transform-box:fill-box] motion-reduce:animate-none" />
        </g>

        <g data-s="ui">
          <g transform="translate(24 66)" fill={copper}>
            <Mark r={10} gap={3.6} dot={1.9} />
          </g>
          {[44, 80, 116].map((x) => <Bar key={x} x={x} y={64} w={26} />)}
          <rect x={262} y={58} width={28} height={16} rx={8} fill={ink} />
          <circle cx={276} cy={66} r={3.5} fill={copper} />
        </g>

        <g data-s="banner">
          <rect x={10} y={81} width={280} height={58} rx={9} fill="url(#ec-banner)" />
          <g transform="translate(246 110)" fill="#F2B48F" fillOpacity={0.45}>
            <Mark r={27} gap={7} dot={3} />
          </g>
          <Bar x={24} y={93} w={118} h={7} fill="#FFFFFF" />
          <Bar x={24} y={106} w={82} h={5} fill="#A9B8C8" />
          <rect x={24} y={118} width={48} height={13} rx={6.5} fill={copper} />
        </g>

        {[0, 1, 2, 3].map((i) => <Card key={i} hook="web-card" x={10 + i * 71.5} y={146} w={65.5} h={70} i={i} />)}
      </g>
    </Slab>
  )
}

// The branded app, and the tap-to-cart loop on it.
const TAP = { x: 51, y: 149 } // the first card's + button
const CART = { x: 100, y: 232 }
function App() {
  return (
    <Slab {...APP} r={24} side="#53687F" face={ink} shine="ec-shine-app">
      <rect x={5} y={5} width={APP.w - 10} height={APP.h - 10} rx={20} fill="#F8FAFC" />
      <rect x={46} y={11} width={40} height={9} rx={4.5} fill={ink} />
      <g data-s="app-ui">
        <g transform="translate(23 34)" fill={copper}>
          <Mark r={9} gap={3.3} dot={1.75} />
        </g>
        <Bar x={38} y={32} w={42} />
        <circle cx={110} cy={34} r={7} fill={mist} />
      </g>

      <g data-s="app-ui">
        <rect x={13} y={47} width={106} height={42} rx={9} fill="url(#ec-offer)" />
        <Bar x={22} y={57} w={50} h={6} fill={ink} />
        <rect x={22} y={69} width={32} height={11} rx={5.5} fill={ink} />
        <g transform="translate(82 50) scale(.95)">{GOODS[0]}</g>
      </g>

      {[2, 1, 3, 0].map((g, i) => (
        <Card key={g} hook="app-card" x={13 + (i % 2) * 55} y={95 + Math.floor(i / 2) * 65} w={51} h={61} i={g} />
      ))}

      {/* Cart bar */}
      <g data-s="app-ui">
        <rect x={13} y={220} width={106} height={26} rx={13} fill={ink} />
        <Bar x={26} y={231} w={48} h={4.5} fill="#53687F" />
        <g transform={`translate(${CART.x} ${CART.y})`}>
          <circle r={9.5} fill={copper} className="animate-bump motion-reduce:animate-none" />
          <path d="M-4-2h8l-1 6h-6zM-2-2a2 2 0 0 1 4 0" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" />
        </g>
      </g>

      {/* Tap on a +, then the item flies down into the cart */}
      <g transform={`translate(${TAP.x} ${TAP.y})`} className="motion-reduce:hidden">
        <circle r={9} stroke={copper} strokeWidth={2} className="animate-tap" />
        <circle r={5.5} fill={copper} stroke="#FFFFFF" strokeWidth={1.5} className="animate-to-cart" style={{ ["--tx" as string]: `${CART.x - TAP.x}px`, ["--ty" as string]: `${CART.y - TAP.y}px` }} />
      </g>
    </Slab>
  )
}

// Striped awning over the web store, hung from its top edge.
function Awning() {
  const { x, y, z, w, h } = WEB
  const n = 12
  const sw = (w + 8) / n
  const [top, low, out] = [z + h + 16, z + h - 3, 18]
  return (
    <g>
      {/* The board the awning hangs from */}
      <g data-s="board">
        <Box x={x - 4} y={y - WEB.t} z={z + h - 8} w={w + 8} d={5} h={24} f={["#F2B48F", "#C47D56", "#A9643F"]} />
      </g>
      {Array.from({ length: n }, (_, i) => {
        const [a, b] = [x - 4 + i * sw, x - 4 + (i + 1) * sw]
        const fill = i % 2 ? "#FFFFFF" : copper
        return (
          <g key={i} data-s="stripe">
            <polygon points={pts([a, y - 10, top], [b, y - 10, top], [b, y + out, low], [a, y + out, low])} fill={fill} />
            <path transform={rightM(a, y + out, low)} d={`M0-.5a${sw / 2} ${sw / 2.4} 0 0 0 ${sw} 0z`} fill={fill} />
          </g>
        )
      })}
    </g>
  )
}

// Floor stations at the ends of the roads. `at` is the footprint centre.
const PosStation = ({ x, y }: { x: number; y: number }) => (
  <>
    <g data-s="piece">
      <Box x={x - 28} y={y - 28} w={56} d={56} h={30} f={["#FFFFFF", "#EAF0F6", "#B9C7D6"]} />
    </g>
    <g data-s="piece">
      <Box x={x - 5} y={y - 5} z={30} w={10} d={10} h={8} f={["#A9B8C8", "#8FA3B8", "#53687F"]} />
    </g>
    <g data-s="piece">
      <Slab x={x - 24} y={y + 4} z={36} w={48} h={32} t={5} r={4} side="#53687F" face={ink}>
        <rect x={3} y={3} width={42} height={26} rx={2} fill="#143C5D" />
        <Bar x={7} y={8} w={20} fill="#A9B8C8" />
        <Bar x={7} y={15} w={14} fill="#A9B8C8" />
        <rect x={30} y={7} width={11} height={18} rx={2} fill={copper} />
      </Slab>
    </g>
  </>
)

const PayStation = ({ x, y }: { x: number; y: number }) => (
  <>
    <g data-s="piece">
      <Box x={x - 24} y={y - 28} w={48} d={56} h={14} f={["#2C6391", "#1C4B70", "#143C5D"]} />
      <g transform={floorM(x - 24, y - 28, 14)}>
        <rect x={6} y={5} width={36} height={18} rx={3} fill="#FFE2C6" />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={14 + (i % 3) * 10} cy={31 + Math.floor(i / 3) * 8} r={2.6} fill={mist} />)}
      </g>
    </g>
    <g data-s="piece">
      <Slab x={x - 17} y={y - 22} z={20} w={34} h={24} t={3} r={4} side="#A9643F" face={copper}>
        <rect y={5} width={34} height={5} fill={ink} />
        <Bar x={5} y={16} w={14} fill="#FFFFFF" />
      </Slab>
    </g>
  </>
)

const ParcelStation = ({ x, y }: { x: number; y: number }) => (
  <>
    <g data-s="piece"><Parcel x={x - 36} y={y - 20} w={34} h={30} /></g>
    <g data-s="piece"><Parcel x={x - 2} y={y - 24} w={40} h={38} /></g>
    <g data-s="piece"><Parcel x={x - 14} y={y + 14} w={28} h={22} /></g>
  </>
)

type Icon = ComponentType<{ className?: string; delay?: number }>
type Station = { from: [number, number]; to: [number, number]; Art: typeof PosStation; Icon: Icon; lift: number; inbound?: boolean }
// from/to are floor points; each road runs along one floor axis. Back to front.
const STATIONS: Station[] = [
  { from: [286, 92], to: [286, -58], Art: PayStation, Icon: icons.PaymentsIcon, lift: 54 },
  { from: [218, 132], to: [218, 288], Art: PosStation, Icon: icons.PosIcon, lift: 78, inbound: true },
  { from: [310, 114], to: [438, 114], Art: ParcelStation, Icon: icons.DeliveryIcon, lift: 48 },
]

export function EcommerceHeroArt() {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`
  const stations = STATIONS.map((s) => {
    const [cx, cy] = P(...s.to)
    return { ...s, cx, cy, tileY: cy - s.lift - 16 - TILE }
  })
  // Floating tiles: stations (tied to their object) and two off the web store (tied to its edge).
  const tiles: { Icon: Icon; cx: number; tileY: number; tie: string }[] = [
    { Icon: icons.SearchIcon, cx: 548, tileY: 26, tie: `M${548 - TILE / 2} ${26 + TILE / 2}H447` },
    { Icon: icons.MarketingIcon, cx: 122, tileY: 176, tie: `M122 ${176}V${122}H180` },
    ...stations.map((s) => ({ Icon: s.Icon, cx: s.cx, tileY: s.tileY, tie: `M${s.cx} ${s.cy - s.lift + 6}V${s.tileY + TILE}` })),
  ]
  const [wx, wy] = P(-20, 20)
  const [ax, ay] = P(APP.x + APP.w / 2, APP.y)

  return (
    <EcommerceHeroIntro>
    <div className="relative aspect-[612/690] w-full" aria-hidden="true">
      <svg viewBox={`${X0} ${Y0} ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
        <defs>
          <radialGradient id="ec-shadow"><stop stopColor="#030A13" stopOpacity=".75" /><stop offset="1" stopColor="#030A13" stopOpacity="0" /></radialGradient>
          <linearGradient id="ec-banner" x2="1" y2="1"><stop stopColor="#0F2F4C" /><stop offset="1" stopColor="#235781" /></linearGradient>
          <linearGradient id="ec-offer" x2="1" y2="1"><stop stopColor="#F2B48F" /><stop offset="1" stopColor="#FFE2C6" /></linearGradient>
        </defs>
        {/* The mark printed across the floor */}
        <g data-s="floor" transform={floorM(70, 90)} fill="#F2B48F" fillOpacity={0.14}>
          <Mark r={250} gap={22} dot={4.6} />
        </g>
        <ellipse data-s="shadow" cx={wx} cy={wy + 8} rx={200} ry={66} fill="url(#ec-shadow)" />
        {stations.map((s, i) => (
          // The mask is what lets the intro draw the dotted road out
          <g key={i} mask={`url(#ec-road-${i})`}>
            <mask id={`ec-road-${i}`} maskUnits="userSpaceOnUse" x={X0} y={Y0} width={FW} height={FH}>
              <path data-s="trace" d={`M${P(...s.from)}L${P(...s.to)}`} pathLength={1} strokeDasharray="1 2" stroke="#fff" strokeWidth={30} />
            </mask>
            <Road from={P(...s.from)} to={P(...s.to)} inbound={s.inbound} i={i} />
          </g>
        ))}
        {/* Foot the web store stands on */}
        <g data-s="stand">
          <Box x={-72} y={-30} w={104} d={46} h={10} f={["#EAF0F6", "#B9C7D6", "#8FA3B8"]} />
          <Box x={-34} y={-14} z={10} w={28} d={10} h={10} f={["#D5DFE9", "#A9B8C8", "#7C91A8"]} />
        </g>
        <g data-s="web">
          <WebStore />
        </g>
        <Awning />
        <ellipse data-s="app-shadow" cx={ax} cy={ay + 4} rx={96} ry={32} fill="url(#ec-shadow)" />
        {/* The shockwave when the phone lands (intro only) */}
        {[0, 1].map((i) => <ellipse key={i} data-s="wave" cx={ax} cy={ay + 4} rx={96} ry={32} stroke={copper} strokeWidth={2.5} opacity={0} />)}
        <g data-s="app">
          <App />
        </g>
        {stations.map(({ Art, to, cx, cy }, i) => (
          <g key={i}>
            <ellipse data-s="spot" cx={cx} cy={cy + 6} rx={70} ry={30} fill="url(#ec-shadow)" />
            <Art x={to[0]} y={to[1]} />
          </g>
        ))}
        {tiles.map((t, i) => (
          <path key={i} data-s="tie" d={t.tie} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
        ))}
      </svg>
      {/* Icon tiles: html over the art, so the icons assemble themselves as they do everywhere else */}
      {tiles.map(({ Icon, cx, tileY }, i) => (
        <div key={i} data-s="tile" className="absolute" style={{ left: pct(cx - TILE / 2 - X0, FW), top: pct(tileY - Y0, FH), width: pct(TILE, FW) }}>
          <div
            className="grid aspect-square place-items-center rounded-[21%] bg-white shadow-[0_14px_16px_rgba(3,10,19,.6)] animate-float motion-reduce:animate-none"
            style={{ animationDelay: `${-i * 0.8}s` }}
          >
            {/* The delay starts the icon assembling just as the intro pops its tile */}
            <Icon className="h-auto w-[64%] text-navy-900" delay={2.8 + i * 0.11} />
          </div>
        </div>
      ))}
    </div>
    </EcommerceHeroIntro>
  )
}
