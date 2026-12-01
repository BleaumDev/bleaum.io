import * as icons from "@/components/icons/product-icons"
import { Box, Mark } from "@/components/views/hero-animation/hero-scene"
import { pts } from "@/components/views/hero-animation/hero-iso"
import { PaymentsHeroIntro } from "./payments-hero-intro"

// Payments hero art: "one platform, every way to pay". A big card terminal in the middle: a card taps it, the screen
// approves, a receipt prints, and the payment runs along dotted trails to the bank, the online checkout and the QR
// wallet. Wordless, so it adds no copy, and no card network marks. Its own silhouette: not the open box (Home,
// Integrations), the platform (Industries), the POS tablet, the web store (Ecommerce) or the megaphone (Marketing).
// Drawn in its finished state. payments-hero-intro.tsx builds the scene on load and then runs the payment loop, using
// the data-s hooks (keep them off elements that have their own transform attribute or CSS animation).
const FW = 612
const FH = 650
const TILE = 76

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const mist = "#EAF0F6"
const line = "#C9D5E1"
const slate = "#53687F"

const TERMINAL = "translate(306 332) rotate(-7)"

const Bar = ({ x, y, w, h = 5, fill = line }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
)

// Contactless waves, opening to the right.
const Waves = ({ x, y, s = 1, stroke }: { x: number; y: number; s?: number; stroke: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={stroke} strokeWidth={3.5} strokeLinecap="round">
    <path d="M-9-7q6 7 0 14" />
    <path d="M0-12q10 12 0 24" />
    <path d="M9-17q14 17 0 34" />
  </g>
)

const Check = ({ r, fill, tick }: { r: number; fill: string; tick: string }) => (
  <>
    <circle r={r} fill={fill} />
    <path d={`M${-r * 0.45} ${r * 0.04}l${r * 0.3} ${r * 0.3} ${r * 0.58}-${r * 0.62}`} stroke={tick} strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
  </>
)

// The terminal, drawn upright and then tipped. The receipt and the inserted card sit behind the body, so the body hides
// whatever is still inside it.
function Terminal() {
  const body = { x: -108, y: -186, width: 216, height: 376, rx: 34 }
  return (
    <g transform={TERMINAL}>
      {/* Receipt, coming out of the top */}
      <g data-s="receipt">
        <path d="M-66-296l11 8 11-8 11 8 11-8 11 8 11-8 11 8 11-8 11 8 11-8 11 8 11-8V-150H-66z" fill="#FFFFFF" />
        <g transform="translate(-40 -258)">
          <Check r={13} fill={copper} tick="#FFFFFF" />
        </g>
        <Bar x={-18} y={-266} w={66} h={7} fill={ink} />
        <Bar x={-18} y={-253} w={42} />
        <Bar x={-52} y={-232} w={104} />
        <Bar x={-52} y={-218} w={76} />
        <path d="M-52-203h104" stroke={line} strokeWidth={3} strokeDasharray="6 6" />
      </g>
      {/* Chip card in the bottom slot */}
      <g data-s="chip">
        <rect x={-66} y={150} width={132} height={90} rx={12} fill="url(#pay-chipcard)" />
        <rect x={-48} y={201} width={30} height={22} rx={5} fill={peach} />
        <path d="M-48 212h30M-38 201v22M-28 201v22" stroke="#A9643F" strokeWidth={1.4} />
        <Bar x={-6} y={209} w={54} h={6} fill="#A9B8C8" />
        <Bar x={-6} y={221} w={30} fill={slate} />
      </g>
      {/* Thickness, then the face */}
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} {...body} transform={`translate(${(20 - i) * 0.85} ${(20 - i) * 0.5})`} fill={i < 3 ? "#53687F" : "#8FA3B8"} />
      ))}
      <rect {...body} fill="url(#pay-body)" />
      <rect x={-72} y={-179} width={144} height={8} rx={4} fill={ink} fillOpacity={0.75} />
      <rect x={-72} y={178} width={144} height={6} rx={3} fill={ink} fillOpacity={0.75} />

      {/* Screen */}
      <g data-s="screen">
        <rect x={-90} y={-158} width={180} height={162} rx={18} fill="url(#pay-screen)" />
        <g transform="translate(-69 -138)" fill={copper}>
          <Mark r={10} gap={3.6} dot={1.9} />
        </g>
        <Bar x={-52} y={-141} w={44} fill={slate} />
        <Bar x={46} y={-141} w={26} fill={slate} />
        {/* Waiting for a tap */}
        <g data-s="idle" opacity={0}>
          <Bar x={-52} y={-109} w={104} h={18} fill="#FFFFFF" />
          <Bar x={-28} y={-82} w={56} h={6} fill="#A9B8C8" />
          <circle cy={-37} r={28} fill={copper} fillOpacity={0.16} />
          <Waves x={-3} y={-37} stroke={copper} />
        </g>
        {/* Approved */}
        <g data-s="ok">
          <g transform="translate(0 -76)">
            <circle r={50} fill={copper} fillOpacity={0.18} />
            <Check r={37} fill={copper} tick={ink} />
          </g>
          <Bar x={-42} y={-22} w={84} h={8} fill="#FFFFFF" />
        </g>
      </g>

      {/* Keypad */}
      {Array.from({ length: 12 }, (_, i) => {
        const [x, y] = [-84 + (i % 3) * 58, 18 + Math.floor(i / 3) * 31]
        return (
          <g key={i} data-s="key">
            <rect x={x} y={y + 3} width={52} height={23} rx={9} fill="#A9B8C8" />
            <rect x={x} y={y} width={52} height={23} rx={9} fill="#FFFFFF" />
            <circle cx={x + 26} cy={y + 11.5} r={3.6} fill={ink} />
          </g>
        )
      })}
      {[
        { fill: slate, glyph: "M-5-5l10 10M5-5L-5 5", stroke: "#FFFFFF" },
        { fill: "#A9B8C8", glyph: "M6 0H-6M-1-5l-5 5 5 5", stroke: ink },
        { fill: copper, glyph: "M-7 0l5 5 9-10", stroke: ink },
      ].map((k, i) => (
        <g key={i} data-s="key">
          <rect x={-84 + i * 58} y={144} width={52} height={25} rx={9} fill={k.fill} />
          <path transform={`translate(${-58 + i * 58} 156.5)`} d={k.glyph} stroke={k.stroke} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <clipPath id="pay-body-clip"><rect {...body} /></clipPath>
      <g clipPath="url(#pay-body-clip)">
        <path data-s="shine" data-w={216} d="M-220-190h62l-90 382h-62z" fill="#FFFFFF" fillOpacity={0.55} />
      </g>
    </g>
  )
}

// The card that taps. It rests up and to the right of the terminal.
function TapCard() {
  return (
    <g transform="translate(500 192) rotate(15)">
      <g data-s="tapcard-in">
        <g data-s="tapcard">
          <rect x={-76} y={-42} width={152} height={96} rx={14} fill="#8F4F2F" />
          <rect x={-76} y={-48} width={152} height={96} rx={14} fill="url(#pay-card)" />
          <rect x={-58} y={-18} width={28} height={21} rx={5} fill={peach} />
          <path d="M-58-8h28M-49-18V3M-39-18V3" stroke="#A9643F" strokeWidth={1.3} />
          <Waves x={46} y={-9} s={0.75} stroke="#FFFFFF" />
          {[0, 1, 2, 3].map((g) => [0, 1, 2].map((d) => <circle key={`${g}${d}`} cx={-55 + g * 29 + d * 7} cy={20} r={2.4} fill="#FFFFFF" />))}
          <Bar x={-58} y={31} w={52} fill={peach} />
          <g transform="translate(52 28)" fill="#FFFFFF" fillOpacity={0.9}>
            <Mark r={13} gap={4.4} dot={2.2} />
          </g>
        </g>
      </g>
    </g>
  )
}

// Online checkout: a browser window with an item and a pay button.
function WebCheckout() {
  return (
    <g transform="translate(6 168) rotate(-4)">
      <rect y={7} width={158} height={118} rx={13} fill="#8FA3B8" />
      <rect width={158} height={118} rx={13} fill="#F8FAFC" />
      <path d="M0 13A13 13 0 0 1 13 0h132a13 13 0 0 1 13 13v11H0z" fill={mist} />
      {[14, 25, 36].map((x) => <circle key={x} cx={x} cy={12} r={3.4} fill={line} />)}
      <rect x={14} y={36} width={44} height={42} rx={8} fill={mist} />
      <path d="M26 55h20l2 18H24zM31 57v-4a5 5 0 0 1 10 0v4" fill={copper} stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
      <Bar x={68} y={41} w={74} h={7} fill={ink} />
      <Bar x={68} y={55} w={52} />
      <Bar x={68} y={68} w={34} h={7} fill={copper} />
      <rect x={14} y={88} width={130} height={20} rx={10} fill={ink} />
      <Bar x={54} y={95.5} w={50} fill="#FFFFFF" />
    </g>
  )
}

// A bank, in the same isometric as the other scenes: plinth, columns, roof.
function Bank() {
  const [x, y] = [96, 372] // floor centre
  const stone = ["#FFFFFF", "#EAF0F6", "#B9C7D6"] as const
  return (
    <>
      <g data-s="bank">
        <Box x={x - 47} y={y - 37} w={94} d={74} h={8} f={stone} />
        <Box x={x - 41} y={y - 31} z={8} w={82} d={62} h={6} f={stone} />
      </g>
      <g data-s="bank">
        <Box x={x - 29} y={y - 20} z={14} w={56} d={38} h={44} f={["#53687F", "#53687F", "#3B5169"]} />
      </g>
      {[[x + 28, y - 26], [x + 28, y - 2], [x - 36, y + 20], [x - 15, y + 20], [x + 6, y + 20], [x + 28, y + 20]].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`} data-s="bank">
          <Box x={cx} y={cy} z={14} w={8} d={8} h={44} f={stone} />
        </g>
      ))}
      <g data-s="bank">
        <Box x={x - 41} y={y - 31} z={58} w={82} d={62} h={10} f={stone} />
      </g>
      <g data-s="bank">
        <polygon points={pts([x - 44, y + 34, 68], [x + 44, y + 34, 68], [x + 44, y, 96], [x - 44, y, 96])} fill={copper} />
        <polygon points={pts([x + 44, y + 34, 68], [x + 44, y - 34, 68], [x + 44, y, 96])} fill="#A9643F" />
        <polygon points={pts([x + 44, y + 19, 73], [x + 44, y - 19, 73], [x + 44, y, 89])} fill={peach} />
      </g>
    </>
  )
}

// The QR wallet on a phone.
const QR = ["1110111", "1010101", "1110111", "0101010", "1110011", "1010110", "1110101"]
function QrPhone() {
  return (
    <g transform="translate(512 442) rotate(8)">
      <rect x={-47} y={-82} width={104} height={176} rx={22} fill="#53687F" />
      <rect x={-52} y={-88} width={104} height={176} rx={22} fill={ink} />
      <rect x={-47} y={-83} width={94} height={166} rx={18} fill="#F8FAFC" />
      <rect x={-17} y={-77} width={34} height={8} rx={4} fill={ink} />
      <g transform="translate(-35 -52)">
        {QR.flatMap((row, r) =>
          [...row].map((c, i) => (c === "1" ? <rect key={`${r}${i}`} data-s="cell" x={i * 10} y={r * 10} width={8.6} height={8.6} rx={2} fill={ink} /> : null)),
        )}
        <g data-s="scanline">
          <rect x={-5} y={32} width={80} height={4} rx={2} fill={copper} />
          <rect x={-5} y={22} width={80} height={10} fill={copper} fillOpacity={0.22} />
        </g>
      </g>
      <rect x={-33} y={36} width={66} height={20} rx={10} fill={copper} />
      <Bar x={-18} y={43.5} w={36} fill={ink} />
      <Bar x={-20} y={67} w={40} />
    </g>
  )
}

// From the terminal out to the bank, the online checkout and the QR wallet.
const TRAILS = ["M208 462C178 404 128 362 96 382", "M194 338C132 352 86 330 86 292", "M422 330C470 298 516 308 518 348"]
// Where the "paid" check lands on each of them.
const PAID = [[142, 400], [158, 164], [566, 362]]

const TILES = [
  { Icon: icons.ComplianceIcon, cx: 92, cy: 84, tie: "M92 122V160" },
  { Icon: icons.LightningIcon, cx: 546, cy: 74, tie: "M546 112Q546 128 536 140" },
  { Icon: icons.ReportingIcon, cx: 470, cy: 606, tie: "M432 606Q384 604 376 530" },
]

// The bits thrown out when the screen approves, round the check.
const BURST = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  const d = i % 2 ? 128 : 94
  return { dx: Math.round(Math.cos(a) * d), dy: Math.round(Math.sin(a) * d), r: i % 3 ? 4 : 6 }
})

export function PaymentsHeroArt() {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`

  return (
    <PaymentsHeroIntro>
      <div className="relative aspect-[612/650] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <radialGradient id="pay-shadow"><stop stopColor="#030A13" stopOpacity=".75" /><stop offset="1" stopColor="#030A13" stopOpacity="0" /></radialGradient>
            <linearGradient id="pay-body" x2="1" y2="1"><stop stopColor="#FFFFFF" /><stop offset=".55" stopColor="#EAF0F6" /><stop offset="1" stopColor="#C3D0DD" /></linearGradient>
            <linearGradient id="pay-screen" x2="1" y2="1"><stop stopColor="#14395C" /><stop offset="1" stopColor="#08182A" /></linearGradient>
            <linearGradient id="pay-card" x2="1" y2="1"><stop stopColor="#F2B48F" /><stop offset=".55" stopColor="#DF9770" /><stop offset="1" stopColor="#A9643F" /></linearGradient>
            <linearGradient id="pay-chipcard" x2="1" y2="1"><stop stopColor="#2C6391" /><stop offset="1" stopColor="#0F2F4C" /></linearGradient>
          </defs>

          {/* The mark printed across the floor */}
          <g data-s="floor" transform="matrix(.866 .5 -.866 .5 306 508)" fill="#F2B48F" fillOpacity={0.17}>
            <Mark r={240} gap={22} dot={4.6} />
          </g>
          <ellipse data-s="shadow" cx={322} cy={536} rx={168} ry={44} fill="url(#pay-shadow)" />
          <ellipse data-s="shadow" cx={94} cy={514} rx={102} ry={38} fill="url(#pay-shadow)" />
          <ellipse data-s="shadow" cx={522} cy={540} rx={80} ry={28} fill="url(#pay-shadow)" />

          {TRAILS.map((d, i) => (
            // The mask is what lets the intro draw the dotted trail out
            <g key={d} mask={`url(#pay-trail-${i})`}>
              <mask id={`pay-trail-${i}`} maskUnits="userSpaceOnUse" x={0} y={0} width={FW} height={FH}>
                <path data-s="trace" d={d} pathLength={1} strokeDasharray="1 2" stroke="#fff" strokeWidth={20} />
              </mask>
              <path d={d} stroke={copper} strokeWidth={5} strokeLinecap="round" strokeDasharray="0 12" />
            </g>
          ))}

          {/* The shockwave when the terminal lands (intro only) */}
          {[0, 1].map((i) => <ellipse key={i} data-s="wave" cx={322} cy={532} rx={130} ry={38} stroke={copper} strokeWidth={2.5} opacity={0} />)}

          <g data-s="terminal">
            <g data-s="press">
              <Terminal />
            </g>
          </g>

          <g data-s="web">
            <g data-s="sat">
              <WebCheckout />
            </g>
          </g>
          <g data-s="sat">
            <Bank />
          </g>
          <g data-s="phone">
            <g data-s="sat">
              <QrPhone />
            </g>
          </g>

          {/* Rings from the tap */}
          {[0, 1, 2].map((i) => <circle key={i} data-s="ping" cx={392} cy={214} r={40} stroke={i === 1 ? peach : copper} strokeWidth={3.5} opacity={0} />)}

          <TapCard />

          {BURST.map((b, i) => (
            <circle key={i} data-s="burst" data-dx={b.dx} data-dy={b.dy} cx={297} cy={256} r={b.r} fill={i % 2 ? peach : copper} opacity={0} />
          ))}

          {/* The payment on its way to the bank, the checkout and the wallet */}
          {TRAILS.map((d) => (
            <g key={d} data-s="coin" data-path={d} opacity={0}>
              <circle cy={3} r={14} fill="#030A13" fillOpacity={0.3} />
              <circle r={14} fill={copper} />
              <circle r={9} fill={peach} />
              <path d="M-4 0l3 3 6-6" stroke={ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
          {PAID.map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <g data-s="paid">
                <circle r={19} fill="#FFFFFF" />
                <Check r={14} fill={copper} tick="#FFFFFF" />
              </g>
            </g>
          ))}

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
              <Icon className="h-auto w-[64%] text-navy-900" delay={2.9 + i * 0.14} />
            </div>
          </div>
        ))}
      </div>
    </PaymentsHeroIntro>
  )
}
