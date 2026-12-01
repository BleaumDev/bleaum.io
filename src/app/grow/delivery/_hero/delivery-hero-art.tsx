import * as icons from "@/components/icons/product-icons"
import { Box, Mark, Parcel } from "@/components/views/hero-animation/hero-scene"
import { P, leftM, pts, rightM } from "@/components/views/hero-animation/hero-iso"
import { DeliveryCtaIntro, DeliveryHeroIntro } from "./delivery-hero-intro"

// Delivery hero art: "from order to door". A slab of city: the order leaves the store for the driver's phone, a van
// drives its route to three homes, a parcel drops at each and the pin and the phone's stop list tick off, and the last
// one is signed for. Wordless, so it adds no copy. Its own silhouette: not the open box (Home, Integrations), the
// platform (Industries), the POS tablet, the web store (Ecommerce), the megaphone (Marketing) or the card terminal
// (Payments).
// Drawn in its finished state. delivery-hero-intro.tsx builds the scene on load and then runs the delivery round, using
// the data-s hooks (keep them off elements that have their own transform attribute or CSS animation).
const FW = 640
const FH = 616
const TILE = 76

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const mist = "#EAF0F6"
const line = "#C9D5E1"
const slate = "#53687F"

const stone = ["#FFFFFF", "#EAF0F6", "#B9C7D6"] as const
const glass = ["#5B8DB5", "#3E6B93", "#2C5679"] as const
const block = ["#245A84", "#1A466A", "#143A59"] as const

const S = 324 // side of the city slab, in floor units (x runs right-down, y runs left-down)
const SHIFT = "translate(-10 -20)" // hero-iso's floor origin, moved to centre the slab in this art

const floor = (x: number, y: number, w: number, d: number, z = 0) => pts([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z])

// The nine blocks, as [start, length] along either axis. The gaps between them are the streets.
const SPANS = [[0, 78], [114, 90], [240, 84]]

// The round, corner by corner and stop by stop. The van only ever drives +x or +y, so it always faces us.
const ROUTE = [[30, 96], [96, 96], [96, 168], [96, 222], [166, 222], [222, 222], [222, 282]]
const REST = P(ROUTE[6][0], ROUTE[6][1]) // where the van is drawn: delivered, at the last door
const routePath = `M${ROUTE.map(([x, y]) => P(x, y).map((n) => n.toFixed(1)).join(" ")).join("L")}`
const routeRel = ROUTE.map(([x, y]) => P(x, y).map((n, k) => (n - REST[k]).toFixed(1)).join(",")).join(" ")

// The three homes: where each stands, which face has the door, where its parcel waits, and the route point it's served from.
const HOMES = [
  { x: 26, y: 146, face: "x", drop: [66, 172], from: ROUTE[2] },
  { x: 146, y: 144, face: "y", drop: [172, 186], from: ROUTE[4] },
  { x: 128, y: 266, face: "x", drop: [174, 290], from: ROUTE[6] },
] as const
const HW = 40
const HD = 38
const HH = 28
const RISE = 18

function Home({ x, y, face }: { x: number; y: number; face: "x" | "y" }) {
  const [X, Y] = [x + HW, y + HD]
  const [mx, my] = [x + HW / 2, y + HD / 2]
  const top = HH + RISE
  return (
    <g data-s="bldg">
      <Box x={x} y={y} z={3} w={HW} d={HD} h={HH - 3} f={stone} />
      {face === "x" ? (
        <>
          <polygon points={pts([x - 3, y - 3, HH], [X + 3, y - 3, HH], [X + 3, my, top], [x - 3, my, top])} fill="#A9643F" />
          <polygon points={pts([X, y, HH], [X, Y, HH], [X, my, top - 2])} fill="#B9C7D6" />
          <polygon points={pts([x - 3, Y + 3, HH - 2], [X + 3, Y + 3, HH - 2], [X + 3, my, top], [x - 3, my, top])} fill={copper} />
          <rect transform={leftM(X + 0.3, my + 6, 3)} y={-18} width={12} height={18} rx={2} fill={ink} />
          <rect transform={rightM(x + 12, Y + 0.3, 12)} y={-10} width={14} height={10} rx={2} fill={peach} />
        </>
      ) : (
        <>
          <polygon points={pts([x - 3, y - 3, HH], [x - 3, Y + 3, HH], [mx, Y + 3, top], [mx, y - 3, top])} fill={copper} />
          <polygon points={pts([x, Y, HH], [X, Y, HH], [mx, Y, top - 2])} fill="#EAF0F6" />
          <polygon points={pts([X + 3, y - 3, HH - 2], [X + 3, Y + 3, HH - 2], [mx, Y + 3, top], [mx, y - 3, top])} fill="#A9643F" />
          <rect transform={rightM(mx - 6, Y + 0.3, 3)} y={-18} width={12} height={18} rx={2} fill={ink} />
          <rect transform={leftM(X + 0.3, my + 7, 12)} y={-10} width={14} height={10} rx={2} fill={peach} />
        </>
      )}
    </g>
  )
}

// The shop the orders come from: awning and door on the street side, the Bleaum mark on its roof.
function Store() {
  return (
    <g data-s="store">
      <Box x={14} y={16} z={3} w={58} d={48} h={46} f={stone} />
      <g transform={rightM(14, 64.3, 3)}>
        <rect x={34} y={-26} width={15} height={26} rx={2} fill={ink} />
        <rect x={8} y={-24} width={19} height={15} rx={2} fill={peach} />
      </g>
      {/* striped awning, tipped out over the street */}
      {Array.from({ length: 6 }, (_, i) => (
        <polygon
          key={i}
          points={pts([14 + (i * 58) / 6, 64, 38], [14 + ((i + 1) * 58) / 6, 64, 38], [14 + ((i + 1) * 58) / 6, 76, 30], [14 + (i * 58) / 6, 76, 30])}
          fill={i % 2 ? "#FFFFFF" : copper}
        />
      ))}
      <Box x={14} y={16} z={49} w={58} d={48} h={5} f={["#F2B48F", "#C47D56", "#A9643F"]} />
      <g transform={`matrix(.866 .5 -.866 .5 ${P(43, 40, 54.5).join(" ")})`} fill="#FFFFFF">
        <Mark r={17} gap={5} dot={2.4} />
      </g>
    </g>
  )
}

// An office tower with lit windows.
function Tower({ x, y, w, d, h, f }: { x: number; y: number; w: number; d: number; h: number; f: readonly [string, string, string] }) {
  const floors = Math.floor((h - 12) / 14)
  return (
    <g data-s="bldg">
      <Box x={x} y={y} z={3} w={w} d={d} h={h} f={f} />
      {Array.from({ length: floors }, (_, i) => (
        <g key={i}>
          <rect transform={rightM(x + 5, y + d + 0.3, 13 + i * 14)} y={-6} width={w - 10} height={6} rx={2} fill={peach} fillOpacity={0.55} />
          <rect transform={leftM(x + w + 0.3, y + d - 5, 13 + i * 14)} y={-6} width={d - 10} height={6} rx={2} fill={peach} fillOpacity={0.25} />
        </g>
      ))}
    </g>
  )
}

function Tree({ x, y }: { x: number; y: number }) {
  const [cx, cy] = P(x, y, 3)
  return (
    <g data-s="bldg">
      <ellipse cx={cx + 3} cy={cy + 1} rx={11} ry={5} fill="#030A13" fillOpacity={0.35} />
      <path d={`M${cx} ${cy}v-12`} stroke="#A9643F" strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={cx} cy={cy - 20} r={11} fill="#4F8FB8" />
      <circle cx={cx - 3.5} cy={cy - 23.5} r={4.5} fill="#8FC0DD" />
    </g>
  )
}

// The delivery van, drawn on the origin (the floor point under its middle) heading +x. Mirrored left to right it heads
// +y, because swapping the floor axes flips the screen; the two side colours swap so the light stays put.
function VanArt({ flip }: { flip?: boolean }) {
  const [lit, dim] = flip ? ["#C3D0DD", "#EAF0F6"] : ["#EAF0F6", "#C3D0DD"]
  const body = ["#FFFFFF", lit, dim] as const
  return (
    <g transform={flip ? "scale(-1 1)" : undefined}>
      <g transform="scale(1.18) translate(-330 -262)">
        <polygon points={floor(-31, -13, 66, 34, 1)} fill="#030A13" fillOpacity={0.32} />
        <Box x={-30} y={-13} z={7} w={40} d={26} h={29} f={body} />
        <polygon points={pts([-30, 13, 7], [10, 13, 7], [10, 13, 13], [-30, 13, 13])} fill={copper} />
        <g transform={rightM(-10, 13.3, 24)} fill={copper}>
          <Mark r={10} gap={3.2} dot={1.6} />
        </g>
        {/* cab: roof, windscreen, nose */}
        <Box x={10} y={-13} z={7} w={18} d={26} h={14} f={body} />
        <polygon points={pts([10, 13, 21], [28, 13, 21], [19, 13, 31], [10, 13, 31])} fill={lit} />
        <polygon points={pts([10, -13, 31], [19, -13, 31], [19, 13, 31], [10, 13, 31])} fill="#FFFFFF" />
        <polygon points={pts([19, -13, 31], [28, -13, 21], [28, 13, 21], [19, 13, 31])} fill="#14395C" />
        <polygon points={pts([13, 13, 22], [25, 13, 22], [18, 13, 29], [13, 13, 29])} fill="#14395C" />
        <polygon points={pts([20, -8, 30], [26, -8, 23], [26, -2, 23], [20, 1, 30])} fill="#FFFFFF" fillOpacity={0.2} />
        <polygon points={pts([28, -13, 7], [28, 13, 7], [28, 13, 12], [28, -13, 12])} fill={slate} />
        {[-9, 9].map((y) => (
          <ellipse key={y} transform={leftM(28.4, y, 16)} rx={2.6} ry={2.4} fill="#F2B48F" />
        ))}
        {[-19, 17].map((x) => (
          <g key={x} transform={rightM(x, 14, 8)}>
            <circle r={7.5} fill="#071321" />
            <circle r={3.4} fill="#A9B8C8" />
          </g>
        ))}
      </g>
    </g>
  )
}

// A map pin standing on the origin: copper while the order is on its way, white with a tick once delivered.
const PIN = "M0 0S-15-13.500-15-24.500a15 15 0 0 1 30 0C15-13.500 0 0 0 0z"
function Pin() {
  return (
    <g data-s="pin-in">
      <g data-s="bob">
        <g data-s="pending" opacity={0}>
          <path d={PIN} fill={copper} />
          <circle cy={-25} r={5.5} fill="#FFFFFF" />
        </g>
        <g data-s="done">
          <path d={PIN} fill="#FFFFFF" />
          <circle cy={-25} r={10} fill={copper} />
          <path d="M-4.500-25l3.200 3.200 6-6.400" stroke="#FFFFFF" strokeWidth={2.600} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  )
}

// Pin tips hang just above each roof
const pinAt = (h: (typeof HOMES)[number]) => P(h.x + HW / 2, h.y + HD / 2, HH + RISE + 8)
const LAST_PIN = pinAt(HOMES[2])

// The bits thrown out when the last order is signed for.
const BURST = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  const d = i % 2 ? 66 : 46
  return { dx: Math.round(Math.cos(a) * d), dy: Math.round(Math.sin(a) * d), r: i % 3 ? 3.5 : 5 }
})

const Bar = ({ x, y, w, h = 5, fill = line }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
)
const tickPath = "M-4 .300l2.800 2.800 5.200-5.600"

// The driver app: turn-by-turn on top, the three stops, a signature and ID check, and the one-tap status button.
function DriverPhone() {
  return (
    <g transform="translate(502 266) rotate(6)">
      <rect x={-68} y={-136} width={150} height={284} rx={30} fill={slate} />
      <rect x={-75} y={-142} width={150} height={284} rx={30} fill={ink} />
      <rect x={-69} y={-136} width={138} height={272} rx={25} fill="#F8FAFC" />
      {/* turn-by-turn */}
      <path d="M-69-111a25 25 0 0 1 25-25h88a25 25 0 0 1 25 25v57H-69z" fill="url(#del-screen)" />
      <path d="M-69-80H69M-30-116v62M26-116v62" stroke="#FFFFFF" strokeOpacity={0.1} strokeWidth={7} />
      <path d="M-46-66h16v-22h56v-14h20" stroke={copper} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52-102l-12-7 3 7-3 7z" fill={peach} />
      <circle cx={-46} cy={-66} r={4.5} fill="#FFFFFF" />
      <rect x={-59} y={-112} width={54} height={22} rx={7} fill="#FFFFFF" />
      <path d="M-50-95v-8h10M-44-107l4 4-4 4" stroke={ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <Bar x={-32} y={-104} w={20} fill={slate} />
      <rect x={-17} y={-131} width={34} height={8} rx={4} fill={ink} />

      {/* the stops */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${-34 + i * 31})`}>
          <g data-s="row">
            <rect x={-60} y={-13} width={120} height={26} rx={9} fill={mist} />
            <circle cx={-46} r={8} stroke={copper} strokeWidth={2.2} fill="#FFFFFF" />
            <g transform="translate(-46 0)">
              <g data-s="row-ok">
                <circle r={9.2} fill={copper} />
                <path d={tickPath} stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
            <Bar x={-30} y={-7} w={[66, 52, 60][i]} h={6} fill={ink} />
            <Bar x={-30} y={3} w={[42, 66, 34][i]} />
          </g>
        </g>
      ))}

      {/* signature, with the ID check beside it */}
      <rect x={-60} y={55} width={120} height={42} rx={10} fill="#FFFFFF" stroke={line} strokeWidth={1.6} strokeDasharray="5 4" />
      <path d="M-50 88h56" stroke={line} strokeWidth={1.4} />
      <path
        data-s="sign"
        d="M-49 83c6-16 14-22 13-10s-7 15 2 5 10-12 9-3 5 8 10-1 8-6 6 1 8 3 14-4"
        pathLength={1}
        strokeDasharray="1 2"
        stroke={ink}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(34 76)">
        <rect x={-18} y={-13} width={36} height={26} rx={5} fill={mist} />
        <circle cx={-8} cy={-3} r={4} fill={slate} />
        <path d="M-14 8c1-5 11-5 12 0z" fill={slate} />
        <Bar x={2} y={-6} w={11} h={3.5} fill={slate} />
        <Bar x={2} y={1} w={8} h={3.5} fill={slate} />
        <g transform="translate(17 -12)">
          <g data-s="idok">
            <circle r={9} fill={copper} stroke="#FFFFFF" strokeWidth={2} />
            <path d={tickPath} stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* one-tap status */}
      <g data-s="tapbtn">
        <rect x={-52} y={105} width={104} height={22} rx={11} fill={copper} />
        <path transform="translate(-24 116)" d={tickPath} stroke={ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        <Bar x={-12} y={113} w={42} h={6} fill={ink} />
      </g>
      <clipPath id="del-phone-clip"><rect x={-75} y={-142} width={150} height={284} rx={30} /></clipPath>
      <g clipPath="url(#del-phone-clip)">
        <path data-s="shine" data-w={150} d="M-150-142h42l-70 284h-42z" fill="#FFFFFF" fillOpacity={0.5} />
      </g>
    </g>
  )
}

// The order, from the store's roof to the driver's phone.
const ORDER = "M318 206C318 146 378 130 424 164"

const TILES = [
  { Icon: icons.ZoneIcon, cx: 90, cy: 188, tie: "M90 226Q90 276 124 316" },
  { Icon: icons.EtaIcon, cx: 276, cy: 66, tie: "M314 66Q388 66 436 118" },
  { Icon: icons.ComplianceIcon, cx: 540, cy: 530, tie: "M502 530Q448 540 418 498" },
]

export function DeliveryHeroArt() {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`

  return (
    <DeliveryHeroIntro>
      <div className="relative aspect-[640/616] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <radialGradient id="del-shadow"><stop stopColor="#030A13" stopOpacity=".75" /><stop offset="1" stopColor="#030A13" stopOpacity="0" /></radialGradient>
            <linearGradient id="del-screen" x2="1" y2="1"><stop stopColor="#1C4B70" /><stop offset="1" stopColor="#0B1E31" /></linearGradient>
          </defs>

          <ellipse data-s="shadow" cx={320} cy={558} rx={290} ry={62} fill="url(#del-shadow)" />

          <g data-s="city">
            <g transform={SHIFT}>
              {/* The slab: two sides with a copper seam, and the road surface on top */}
              <polygon points={pts([0, S, 0], [S, S, 0], [S, S, -22], [0, S, -22])} fill="#0A2138" />
              <polygon points={pts([S, 0, 0], [S, S, 0], [S, S, -22], [S, 0, -22])} fill="#071829" />
              <polyline points={pts([0, S, -9], [S, S, -9], [S, 0, -9])} stroke={copper} strokeWidth={3} strokeOpacity={0.8} />
              <polygon points={floor(0, 0, S, S)} fill="#102F4D" />
              <polyline points={pts([0, S, 0], [S, S, 0], [S, 0, 0])} stroke="#4F8FB8" strokeWidth={1.4} strokeOpacity={0.6} />
              {[96, 222].map((c) => (
                <path
                  key={c}
                  d={`M${P(0, c).join(" ")}L${P(S, c).join(" ")}M${P(c, 0).join(" ")}L${P(c, S).join(" ")}`}
                  stroke="#FFFFFF"
                  strokeOpacity={0.22}
                  strokeWidth={1.8}
                  strokeDasharray="7 9"
                />
              ))}
              {SPANS.flatMap(([y, d]) =>
                SPANS.map(([x, w]) => (
                  <g key={`${x}-${y}`} data-s="block">
                    <Box x={x} y={y} w={w} d={d} h={3} f={block} />
                  </g>
                )),
              )}

              {/* The delivery zone */}
              <g data-s="zone">
                <polygon
                  points={pts([12, 66, 3.5], [132, 66, 3.5], [132, 186, 3.5], [256, 186, 3.5], [256, 316, 3.5], [68, 316, 3.5], [68, 252, 3.5], [12, 252, 3.5])}
                  fill={copper}
                  fillOpacity={0.09}
                  stroke={peach}
                  strokeOpacity={0.55}
                  strokeWidth={2}
                  strokeDasharray="8 7"
                  strokeLinejoin="round"
                />
              </g>

              {/* The route: dotted ahead of the van, solid behind it */}
              <mask id="del-route" maskUnits="userSpaceOnUse" x={0} y={0} width={FW} height={FH}>
                <path data-s="trace" d={routePath} pathLength={1} strokeDasharray="1 2" stroke="#fff" strokeWidth={20} />
              </mask>
              <path mask="url(#del-route)" d={routePath} stroke={peach} strokeWidth={5} strokeLinecap="round" strokeDasharray="0 11" />
              <path data-s="progress" d={routePath} pathLength={1} strokeDasharray="1 2" stroke={copper} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />

              {/* Back to front */}
              <Store />
              <Tower x={126} y={20} w={32} d={32} h={74} f={glass} />
              <Tower x={168} y={34} w={28} d={30} h={48} f={stone} />
              <Tree x={262} y={34} />
              <Tree x={296} y={50} />
              <Home {...HOMES[0]} />
              <Tree x={16} y={196} />
              <Home {...HOMES[1]} />
              <Tower x={258} y={132} w={44} d={46} h={34} f={glass} />
              <Tower x={22} y={262} w={36} d={36} h={42} f={stone} />
              <Tree x={58} y={308} />
              <Home {...HOMES[2]} />
              <Tree x={270} y={264} />
              <Tree x={300} y={296} />
              <Tree x={264} y={306} />

              {HOMES.map((h) => {
                const at = P(h.drop[0] + 6, h.drop[1] + 6, 8)
                const from = P(h.from[0], h.from[1], 26)
                return (
                  <g key={h.drop.join()} data-s="parcel" data-dx={(from[0] - at[0]).toFixed(1)} data-dy={(from[1] - at[1]).toFixed(1)}>
                    <Parcel x={h.drop[0]} y={h.drop[1]} z={3} w={13} h={11} />
                  </g>
                )
              })}

              <g transform={`translate(${REST.join(" ")})`}>
                <g data-s="van" data-pts={routeRel}>
                  <g data-s="van-in">
                    {[0, 1].map((i) => <ellipse key={i} data-s="gps" rx={44} ry={25} stroke={peach} strokeWidth={2.5} opacity={0} />)}
                    <g data-s="van-body">
                      <g data-s="van-x" opacity={0}>
                        <VanArt />
                      </g>
                      <g data-s="van-y">
                        <VanArt flip />
                      </g>
                    </g>
                  </g>
                </g>
              </g>

              {HOMES.map((h) => (
                <g key={h.drop.join()} transform={`translate(${pinAt(h).join(" ")})`}>
                  <Pin />
                </g>
              ))}
              {BURST.map((b, i) => (
                <circle key={i} data-s="burst" data-dx={b.dx} data-dy={b.dy} cx={LAST_PIN[0]} cy={LAST_PIN[1] - 25} r={b.r} fill={i % 2 ? peach : copper} opacity={0} />
              ))}
            </g>
          </g>

          {/* Mask so the intro can draw the order's dotted trail out */}
          <mask id="del-order" maskUnits="userSpaceOnUse" x={0} y={0} width={FW} height={FH}>
            <path data-s="order-trace" d={ORDER} pathLength={1} strokeDasharray="1 2" stroke="#fff" strokeWidth={20} />
          </mask>
          <path mask="url(#del-order)" d={ORDER} stroke={copper} strokeWidth={5} strokeLinecap="round" strokeDasharray="0 12" />

          <g data-s="phone">
            <g data-s="hover">
              <DriverPhone />
            </g>
          </g>

          {/* The order on its way: a bag on a copper disc */}
          <g data-s="token" data-path={ORDER} opacity={0}>
            <circle cy={3} r={17} fill="#030A13" fillOpacity={0.3} />
            <circle r={17} fill={copper} />
            <path d="M-7-3H7l1.500 11h-17zM-3.500-1v-4a3.500 3.500 0 0 1 7 0v4" fill="#FFFFFF" stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
          </g>

          {TILES.map((t) => (
            <path key={t.tie} data-s="tie" d={t.tie} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
          ))}
        </svg>
        {/* Icon tiles: html over the art, so the icons assemble themselves as they do everywhere else */}
        {TILES.map(({ Icon, cx, cy }, i) => (
          <div key={i} data-s="tile" className="absolute" style={{ left: pct(cx - TILE / 2, FW), top: pct(cy - TILE / 2, FH), width: pct(TILE, FW) }}>
            <div
              className="grid aspect-square place-items-center rounded-[21%] bg-white shadow-[0_14px_16px_rgba(3,10,19,.6)] animate-float motion-reduce:animate-none"
              style={{ animationDelay: `${-i * 1.1}s` }}
            >
              {/* The delay starts the icon assembling just as the intro pops its tile */}
              <Icon className="h-auto w-[64%] text-navy-900" delay={2.7 + i * 0.14} />
            </div>
          </div>
        ))}
      </div>
    </DeliveryHeroIntro>
  )
}

// ── Call-to-action art: the end of one round, up close. The van pulls up, the parcel lands on the doorstep, the
// customer waves and their order update ticks over to delivered. Built from the hero's parts, and wordless like it.
const CTA_W = 480
const CTA_H = 396
const LANE = 96 // the middle of the street
const END = 190 // the street's length
const PARK = 146 // where the van stops
const along = (x: number) => P(x, LANE)
const CTA_REST = along(PARK)
const rel = (x: number) => along(x).map((n, k) => (n - CTA_REST[k]).toFixed(1)).join(",")
const street = `M${along(0).join(" ")}L${along(END).join(" ")}`
const DOORSTEP = [54, 63] as const

export function DeliveryCtaArt() {
  const from = P(PARK - 34, LANE, 24)
  const to = P(DOORSTEP[0] + 5.5, DOORSTEP[1] + 5.5, 8)
  const pin = P(26 + HW / 2, 22 + HD / 2, HH + RISE + 8)
  const customer = P(20, 70, 3)

  return (
    <DeliveryCtaIntro>
      <svg viewBox={`0 0 ${CTA_W} ${CTA_H}`} className="block h-auto w-full overflow-visible" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="del-cta-shadow"><stop stopColor="#030A13" stopOpacity=".75" /><stop offset="1" stopColor="#030A13" stopOpacity="0" /></radialGradient>
        </defs>

        {/* The mark printed across the floor, in place of the section's usual bloom */}
        <g data-s="floor" transform="matrix(.866 .5 -.866 .5 240 248)" fill="#F2B48F" fillOpacity={0.24}>
          <Mark r={258} gap={23} dot={5} />
        </g>
        <ellipse data-s="shadow" cx={240} cy={338} rx={210} ry={56} fill="url(#del-cta-shadow)" />

        <g data-s="city">
          <g transform="translate(199 93) scale(1.6) translate(-330 -262)">
            <polygon points={pts([0, 132, 0], [END, 132, 0], [END, 132, -14], [0, 132, -14])} fill="#0A2138" />
            <polygon points={pts([END, 0, 0], [END, 132, 0], [END, 132, -14], [END, 0, -14])} fill="#071829" />
            <polyline points={pts([0, 132, -6], [END, 132, -6], [END, 0, -6])} stroke={copper} strokeWidth={2} strokeOpacity={0.8} />
            <polygon points={floor(0, 0, END, 132)} fill="#102F4D" />
            <Box x={0} y={0} w={END} d={78} h={3} f={block} />
            <Box x={0} y={114} w={END} d={18} h={3} f={block} />
            {/* the path from the door to the street */}
            <polygon points={floor(39, 60, 14, 18, 3.2)} fill="#B9C7D6" fillOpacity={0.55} />

            <path d={street} stroke={peach} strokeWidth={3.4} strokeLinecap="round" strokeDasharray="0 8" />
            <path data-s="progress" d={street} pathLength={1} strokeDasharray={`${PARK / END} 2`} stroke={copper} strokeWidth={4} strokeLinecap="round" />

            <Tree x={10} y={20} />
            <Home x={26} y={22} face="y" />
            <Tree x={84} y={30} />
            <Tower x={108} y={16} w={30} d={30} h={40} f={glass} />
            <Tree x={156} y={30} />
            <Tree x={174} y={56} />

            <g transform={`translate(${customer.join(" ")})`}>
              <g data-s="person">
                <ellipse rx={9} ry={4} fill="#030A13" fillOpacity={0.35} />
                <path d="M-6.500 0v-10a6.500 6.500 0 0 1 13 0V0z" fill={copper} />
                <path data-s="arm" d="M5-11l6.500-7" stroke={copper} strokeWidth={3} strokeLinecap="round" />
                <circle cy={-22} r={5} fill={peach} />
              </g>
              {/* a happy customer */}
              <g transform="translate(-12 -45)">
                <g data-s="heart">
                  <path d="M-14-6a7 7 0 0 1 7-7H7a7 7 0 0 1 7 7V3a7 7 0 0 1-7 7H8l1 7-9-7h-7a7 7 0 0 1-7-7z" fill="#FFFFFF" />
                  <path d="M0 5.500S-7.500 1-7.500-3.500A3.800 3.800 0 0 1 0-5.600a3.800 3.800 0 0 1 7.500 2.100C7.500 1 0 5.500 0 5.500z" fill={copper} />
                </g>
              </g>
            </g>

            <g data-s="parcel" data-dx={(from[0] - to[0]).toFixed(1)} data-dy={(from[1] - to[1]).toFixed(1)}>
              <Parcel x={DOORSTEP[0]} y={DOORSTEP[1]} z={3} w={11} h={10} />
            </g>

            <g transform={`translate(${CTA_REST.join(" ")})`}>
              <g data-s="van" data-from={rel(20)} data-to={rel(END)} data-start={20 / END} data-park={PARK / END}>
                {[0, 1].map((i) => <ellipse key={i} data-s="gps" rx={44} ry={25} stroke={peach} strokeWidth={1.8} opacity={0} />)}
                <g data-s="van-body">
                  <VanArt />
                </g>
              </g>
            </g>

            <g transform={`translate(${pin.join(" ")})`}>
              <Pin />
            </g>
            {BURST.map((b, i) => (
              <circle key={i} data-s="burst" data-dx={b.dx * 0.7} data-dy={b.dy * 0.7} cx={pin[0]} cy={pin[1] - 25} r={b.r * 0.7} fill={i % 2 ? peach : copper} opacity={0} />
            ))}
          </g>
        </g>

        {/* The customer's order update: three steps, the last one reached at the door */}
        <path data-s="tie" d="M236 34Q274 20 308 46" stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
        <g transform="translate(308 40)">
          <g data-s="note">
            <g data-s="bob">
              <rect y={6} width={162} height={70} rx={16} fill="#030A13" fillOpacity={0.35} />
              <rect width={162} height={70} rx={16} fill="#FFFFFF" />
              <g transform="translate(30 27)">
                <circle r={15} fill={mist} />
                <path d="M-6 4h12c-2-2-2-4-2-7a4 4 0 0 0-8 0c0 3 0 5-2 7zM-2 7a2 2 0 0 0 4 0" stroke={slate} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                <g data-s="note-ok">
                  <circle r={15.5} fill={copper} />
                  <path d="M-6.500.500l4.500 4.500 8.500-9" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              <Bar x={54} y={18} w={86} h={7} fill={ink} />
              <Bar x={54} y={31} w={60} />
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <Bar x={14 + i * 47} y={52} w={40} h={6} fill={mist} />
                  <g data-s="step">
                    <Bar x={14 + i * 47} y={52} w={40} h={6} fill={copper} />
                  </g>
                </g>
              ))}
            </g>
          </g>
        </g>
      </svg>
    </DeliveryCtaIntro>
  )
}
