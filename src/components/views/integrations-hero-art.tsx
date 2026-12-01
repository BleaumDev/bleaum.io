import * as icons from "@/components/icons/product-icons"
import { Box, Mark } from "./hero-animation/hero-scene"
import { IconTiles, TILE, layers } from "./hero-parts"
import { IntegrationsHeroIntro } from "./integrations-hero-intro"

// Integrations hero art: "One platform. Total sync." A thick jigsaw seen at an angle. The parts of the business the
// page names (mobile apps, ecommerce, POS, delivery, payments, compliance, with inventory and reporting) lock round
// the Bleaum piece, a sync ring turns under them, and data runs both ways to the live partners and the state system.
// Wordless on purpose: icons and logos only, so it adds no copy. Its own silhouette: not the open box (Home),
// platform, tablet, web store, megaphone, card terminal, city slab, magnifying glass, shield or stock rack.
// Crisp, with solid sides and no soft shadows or glows, like the other heroes.
// On load the scene builds itself: integrations-hero-intro.tsx animates the data-s hooks (keep them off elements that
// have their own transform attribute or CSS animation).

export type Pt = readonly [number, number]
const GAP = 18 // road dot spacing
const p = (...v: Pt[]) => v.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")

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

const FW = 612
const FH = 440
const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"

// ── The board: three pieces by three, S units each, flat on the isometric floor ──
const S = 94
const MID = (3 * S) / 2
const THICK = 20
const CENTRE = [306, 244] as const // where the middle of the board's top lands in the art
// The canvas point of board point (x, y) at height z.
const at = (x: number, y: number, z = 0): Pt => [CENTRE[0] + (x - y) * 0.866, CENTRE[1] + (x + y - 2 * MID) * 0.5 - z]
// Lays flat art on the floor at height z, in board units.
const floor = (z = 0) => `matrix(.866,.5,-.866,.5,${at(0, 0, z).map((n) => n.toFixed(1)).join(",")})`

// A jigsaw edge from 0 to 1 along u, its knob reaching v: cubic curves as flat point lists, so reversing one is exact.
const KNOB: Pt[] = [
  [0, 0], [0.13, 0], [0.25, 0], [0.38, 0], [0.43, 0], [0.43, 0.04], [0.4, 0.08], [0.34, 0.18], [0.41, 0.25], [0.5, 0.25],
  [0.59, 0.25], [0.66, 0.18], [0.6, 0.08], [0.57, 0.04], [0.57, 0], [0.62, 0], [0.75, 0], [0.87, 0], [1, 0],
]
const FLAT: Pt[] = [[0, 0], [0.33, 0], [0.66, 0], [1, 0]]
// Which way each inner knob points: ACROSS[line][column] for lines along x, DOWN[line][row] for lines along y.
// The centre piece pushes all four of its knobs out into its neighbours.
const ACROSS = [[0, 0, 0], [-1, -1, 1], [1, 1, -1], [0, 0, 0]]
const DOWN = [[0, 0, 0], [1, -1, 1], [-1, 1, -1], [0, 0, 0]]

const edge = (sign: number, point: (u: number, v: number) => Pt) => (sign ? KNOB : FLAT).map(([u, v]) => point(u * S, v * S * sign))
function outline(c: number, r: number) {
  const across = (line: number) => edge(ACROSS[line][c], (u, v) => [c * S + u, line * S + v])
  const down = (line: number) => edge(DOWN[line][r], (u, v) => [line * S + v, r * S + u])
  const sides = [across(r), down(c + 1), across(r + 1).reverse(), down(c).reverse()]
  return `M${p(sides[0][0])}${sides.map((side) => `C${p(...side.slice(1))}`).join("")}z`
}

const WHITE = { top: "#F8FAFC", side: "#8FA3B8", rim: "#53687F", icon: "text-navy-900" }
const BLUE = { top: "#2C6391", side: "#143C5D", rim: "#0B2540", icon: "text-white" }
// Back to front, so each piece covers the sides of the ones behind it.
const PIECES = [
  { c: 0, r: 0, Icon: icons.CartIcon, look: WHITE },
  { c: 1, r: 0, Icon: icons.ReportingIcon, look: BLUE },
  { c: 0, r: 1, Icon: icons.InventoryIcon, look: BLUE },
  { c: 2, r: 0, Icon: icons.DeliveryIcon, look: WHITE },
  { c: 0, r: 2, Icon: icons.StoreIcon, look: WHITE },
  { c: 2, r: 1, Icon: icons.ComplianceIcon, look: BLUE },
  { c: 1, r: 2, Icon: icons.PaymentsIcon, look: BLUE },
  { c: 2, r: 2, Icon: icons.PosIcon, look: WHITE },
].map((q) => ({
  ...q,
  d: outline(q.c, q.r),
  // The pieces beside the centre are lit first, then the corners.
  ring: q.c === 1 || q.r === 1 ? 1 : 2,
  // How far out it starts before it slides home
  from: at((q.c - 1) * 70 + MID, (q.r - 1) * 70 + MID).map((n, i) => n - CENTRE[i]),
}))

function Piece({ d, look, from }: (typeof PIECES)[number]) {
  return (
    <g data-s="piece" data-dx={from[0].toFixed(1)} data-dy={(from[1] - 46).toFixed(1)}>
      {layers(THICK).map((k) => <path key={k} d={d} transform={floor(-k)} fill={look.side} />)}
      <path d={d} transform={floor()} fill={look.top} stroke={look.rim} strokeWidth={1.8} />
    </g>
  )
}

const HUB = outline(1, 1)
const RISE = 10 // the Bleaum piece stands proud of the rest
function Hub() {
  return (
    <g data-s="hub">
      {layers(THICK + RISE).map((k) => <path key={k} d={HUB} transform={floor(RISE - k)} fill="#8F4F2F" />)}
      <g transform={floor(RISE)}>
        <path d={HUB} fill="url(#ig-hub)" stroke={peach} strokeWidth={2.2} />
        <g data-s="mark" transform={`translate(${MID} ${MID})`} fill={ink}>
          <Mark r={40} gap={10} dot={4.3} />
        </g>
      </g>
    </g>
  )
}

// Two arrows chasing each other round the floor under the board.
const RING = 224
function SyncRing() {
  const on = (deg: number, r = RING): Pt => [Math.cos((deg * Math.PI) / 180) * r, Math.sin((deg * Math.PI) / 180) * r]
  return (
    <g transform={`matrix(.866,.5,-.866,.5,${p(at(MID, MID, -30))})`}>
      <g data-s="ring">
        <g className="origin-center animate-spin [animation-duration:28s] [transform-box:fill-box] motion-reduce:animate-none">
          <circle r={RING + 20} stroke="none" />
          {[0, 180].map((turn) => {
            const [a, b] = [turn - 14, turn + 134]
            const tip: Pt = [on(b)[0] - Math.sin((b * Math.PI) / 180) * 22, on(b)[1] + Math.cos((b * Math.PI) / 180) * 22]
            return (
              <g key={turn}>
                <path d={`M${p(on(a))}A${RING} ${RING} 0 0 1 ${p(on(b))}`} stroke={copper} strokeWidth={7} strokeLinecap="round" />
                <polygon points={p(tip, on(b, RING + 15), on(b, RING - 15))} fill={copper} />
              </g>
            )
          })}
        </g>
      </g>
    </g>
  )
}

// From the middle of each side of the board, half way down its edge, out along that floor axis.
const REACH = 140
const road = (x: number, y: number, dx: number, dy: number) => {
  const from = at(x, y, -THICK / 2)
  return { from, to: [from[0] + dx * REACH * 0.866, from[1] + dy * REACH * 0.5] as Pt }
}
// Back left, back right, front left, front right.
const ROADS = [road(0, MID, -1, -1), road(MID, 0, 1, -1), road(MID, 2 * MID, -1, 1), road(2 * MID, MID, 1, 1)]

const FLOAT = 66 // a tile's middle above its plinth
// Live integrations only (QuickBooks is still Coming Soon). The fourth road is state reporting, which has no logo.
const LOGOS = ["/integrations/googleanalytics.png", "/integrations/aeropay.png", "/integrations/idscan.png"]
const STATE = { Icon: icons.StateSyncIcon, cx: ROADS[3].to[0], cy: ROADS[3].to[1] - FLOAT }

// A partner's plinth at the end of its road. hero-iso.ts puts its origin at (330, 262).
function Plinth({ at: [x, y] }: { at: Pt }) {
  return (
    <g transform={`translate(${x - 330} ${y - 262})`}>
      <g data-s="plinth">
        <Box x={-26} y={-26} z={-16} w={52} d={52} h={16} f={["#3A79A9", "#1D4A70", "#0F2F4C"]} />
        <ellipse cx={330} cy={262} rx={9} ry={5} fill={copper} />
      </g>
    </g>
  )
}

function LogoTile({ href, at: [x, y] }: { href: string; at: Pt }) {
  return (
    <g transform={`translate(${x - TILE / 2} ${y - FLOAT - TILE / 2})`}>
      <g data-s="tile">
        {layers(7).map((k) => <rect key={k} x={k} y={k} width={TILE} height={TILE} rx={16} fill={k === 7 ? "#B4C4D3" : "#6F849B"} />)}
        <rect width={TILE} height={TILE} rx={16} fill="#FFFFFF" />
        <image href={href} x={9} y={9} width={TILE - 18} height={TILE - 18} preserveAspectRatio="xMidYMid meet" />
      </g>
    </g>
  )
}

const ICON = 46 // an icon's side
const CLEAR = 9 // how far the icons beside the centre step away from its knobs, in board units

export function IntegrationsHeroArt() {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`

  return (
    <IntegrationsHeroIntro>
      <div className="relative aspect-[612/440] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="ig-hub" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFD2B0" /><stop offset=".55" stopColor="#DF9770" /><stop offset="1" stopColor="#B9714A" /></linearGradient>
          </defs>
          <SyncRing />
          {/* Total sync: a packet each way on every road */}
          {ROADS.map((road, i) => (
            <g key={i} data-s="road">
              <Road {...road} i={i} glow={false} />
              <Road {...road} i={i + 1.5} inbound glow={false} />
            </g>
          ))}
          {ROADS.map(({ to }, i) => (
            <g key={i}>
              <path data-s="tie" d={`M${p(to)}V${to[1] - FLOAT + TILE / 2}`} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
              <Plinth at={to} />
            </g>
          ))}
          {PIECES.map((q) => <Piece key={q.d} {...q} />)}
          {/* The pieces light up as the centre sends out: after all of them, so no neighbour hides half an outline */}
          {PIECES.map((q) => (
            <path key={q.d} data-s="seam" data-ring={q.ring} d={q.d} transform={floor()} stroke={q.look === WHITE ? copper : peach} strokeWidth={4} opacity={0} />
          ))}
          <g transform={floor()}>
            <g transform={`translate(${MID} ${MID})`}>
              {[0, 1].map((i) => <rect key={i} data-s="ping" x={-S / 2} y={-S / 2} width={S} height={S} rx={20} stroke={peach} strokeWidth={4} opacity={0} />)}
            </g>
          </g>
          <Hub />
          {LOGOS.map((href, i) => <LogoTile key={href} href={href} at={ROADS[i].to} />)}
        </svg>
        {/* Each piece's icon, in html so it assembles itself as icons do everywhere else, upright so it stays sharp */}
        {PIECES.map(({ Icon, look, c, r, ring }, i) => {
          const step = (n: number) => (ring === 1 ? (n - 1) * CLEAR : 0)
          const [x, y] = at((c + 0.5) * S + step(c), (r + 0.5) * S + step(r))
          return (
            <div key={i} className="absolute aspect-square" style={{ left: pct(x - ICON / 2, FW), top: pct(y - ICON / 2, FH), width: pct(ICON, FW) }}>
              <div data-s="face" data-ring={ring} className="size-full">
                <Icon className={`size-full ${look.icon} [stroke-width:2.6] [&_[data-dot]]:!opacity-100`} delay={1.9 + i * 0.07} />
              </div>
            </div>
          )
        })}
        <IconTiles tiles={[STATE]} width={FW} height={FH} delay={2.9} />
      </div>
    </IntegrationsHeroIntro>
  )
}
