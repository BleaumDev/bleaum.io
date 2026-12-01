import * as icons from "@/components/icons/product-icons"
import { Mark } from "@/components/views/hero-animation/hero-scene"
import { MarketingHeroIntro } from "./marketing-hero-intro"

// Marketing hero art: "the right message, to the right people". A megaphone sends messages along dotted trails to the
// chosen customers, who light up and react as each one lands, while a loyalty card stamps itself beside them.
// Wordless, so it adds no copy. Its own silhouette: not the open box (Home, Integrations), the platform (Industries),
// the POS tablet or the web store (Ecommerce).
// On load the scene builds itself: marketing-hero-intro.tsx animates the data-s hooks (keep them off elements that
// have their own transform attribute or CSS animation).
const FW = 612
const FH = 650
const TILE = 76

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const mist = "#EAF0F6"
const line = "#C9D5E1"

// The megaphone is drawn level, mouth to the right, then tipped up into place.
const HORN = "translate(262 232) rotate(-18)"
const CONE = "M-72-40L135-128V128L-72 40z"
const MOUTH = [390, 190] as const // where the mouth lands on the page

const heart = "M0 7C-11 0-9-9-4-8c2 0 3 1 4 3 1-2 2-3 4-3 5-1 7 8-4 15z"
const star = "M0-9L2.6-3.4 8.8-2.7 4.2 1.5 5.4 7.6 0 4.5-5.4 7.6-4.2 1.5-8.8-2.7-2.6-3.4z"

function Megaphone() {
  return (
    <g transform={HORN}>
      {/* Handle and trigger, under the housing */}
      <path d="M-112 34l-15 92a11 11 0 0 0 11 13h14a11 11 0 0 0 11-9l11-96z" fill="#143C5D" />
      <path d="M-112 34l-15 92a11 11 0 0 0 5 11l17-103z" fill="#2C6391" />
      <path d="M-80 42q27 20-6 42" stroke={copper} strokeWidth={7} strokeLinecap="round" />
      {/* Back housing */}
      <rect x={-142} y={-23} width={14} height={46} rx={7} fill={copper} />
      <rect x={-132} y={-46} width={66} height={92} rx={20} fill="url(#mk-housing)" />
      <rect x={-120} y={-34} width={38} height={7} rx={3.5} fill="#FFFFFF" fillOpacity={0.28} />
      {/* Cone */}
      <path d={CONE} fill="url(#mk-cone)" />
      <g clipPath="url(#mk-cone-clip)">
        {/* White band, curved round the cone */}
        <path d="M68-100q27 100 0 200h24q30-110 0-220z" fill="url(#mk-band)" />
        <g transform="translate(12 0)" fill="#FFFFFF" fillOpacity={0.9}>
          <Mark r={30} gap={7.4} dot={3.2} />
        </g>
        <path data-s="shine" data-w={300} d="M-190-140h54l-70 280h-54z" fill="#FFFFFF" fillOpacity={0.32} />
      </g>
      <path d="M-70-37L130-123" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />
      {/* Collar between the housing and the cone */}
      <rect x={-80} y={-45} width={14} height={90} rx={7} fill={mist} />
      {/* Mouth: rim, dark inside, driver */}
      <ellipse cx={135} rx={47} ry={130} fill={peach} />
      <ellipse cx={137} rx={37} ry={117} fill="url(#mk-inside)" />
      <ellipse cx={126} rx={15} ry={46} fill="#A9643F" />
      <ellipse cx={130} rx={9} ry={29} fill={copper} />
    </g>
  )
}

// A customer standing on a disc. The chosen ones are copper, ringed, and react as a message reaches them.
type Customer = { x: number; y: number; wave?: number }
// Back to front. `wave` is the chosen customers' turn: which message is theirs.
const AUDIENCE: Customer[] = [
  { x: 440, y: 424 },
  { x: 378, y: 460, wave: 1 },
  { x: 502, y: 460 },
  { x: 316, y: 496 },
  { x: 564, y: 496, wave: 0 },
  { x: 378, y: 532 },
  { x: 502, y: 532 },
  { x: 440, y: 568, wave: 2 },
]
const FIRST = 3.2 // seconds until the first message leaves, after the intro has drawn the trails
const GAP = 1.5 // seconds between messages; three of them share the 4.5s loop

function Person({ x, y, wave }: Customer) {
  const on = wave !== undefined
  const [top, side, body] = on ? [copper, "#A9643F", "#FFFFFF"] : ["#53687F", "#2F4560", "#8FA3B8"]
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-s="person">
        {on && (
          <g data-s="lit">
            <ellipse cy={3} rx={36} ry={20} stroke={copper} strokeWidth={2.5} className="origin-center animate-halo [transform-box:fill-box] motion-reduce:hidden" style={{ animationDelay: `${FIRST + wave * GAP + 2}s`, animationDuration: "1.5s" }} />
          </g>
        )}
        <ellipse cy={7} rx={31} ry={17} fill={side} />
        <ellipse rx={31} ry={17} fill={top} />
        <path d="M-16 0v-15a16 16 0 0 1 32 0V0a16 7 0 0 1-32 0z" fill={body} />
        <path d="M2-31a16 16 0 0 1 14 16V0a16 7 0 0 1-8 5z" fill={ink} fillOpacity={0.12} />
        <circle cy={-45} r={12} fill={body} />
      </g>
    </g>
  )
}

// What the megaphone sends: an email, a text, a gift.
const MESSAGES = [
  <g key="mail">
    <rect x={-11} y={-8} width={22} height={16} rx={3} stroke={ink} strokeWidth={2.2} />
    <path d="M-10-6L0 2l10-8" stroke={copper} strokeWidth={2.4} strokeLinejoin="round" />
  </g>,
  <g key="text">
    <path d="M-8-10h16a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-9l-7 6V6a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill={ink} />
    {[-5, 0, 5].map((x) => <circle key={x} cx={x} cy={-2} r={1.8} fill={peach} />)}
  </g>,
  <g key="gift">
    <rect x={-10} y={-3} width={20} height={13} rx={2} fill={ink} />
    <rect x={-12} y={-7} width={24} height={6} rx={2} fill={ink} />
    <path d="M0-7v17M0-8c-3-6-9-3-5 0zM0-8c3-6 9-3 5 0z" stroke={copper} strokeWidth={2.4} strokeLinejoin="round" />
  </g>,
]
// One trail per chosen customer, from the sound arcs down to just over their head. Indexed by `wave`.
const TRAILS = ["M486 214C568 240 594 320 566 416", "M452 262C474 330 424 336 380 380", "M482 242C532 320 488 420 442 488"]

// The loyalty card: a branded header over five stamps that punch in one after another. The last one is the reward.
function LoyaltyCard() {
  return (
    <g transform="translate(34 458) rotate(-7)">
      <rect y={9} width={226} height={134} rx={18} fill="#8FA3B8" />
      <rect width={226} height={134} rx={18} fill="#F8FAFC" />
      <path d="M0 18A18 18 0 0 1 18 0h190a18 18 0 0 1 18 18v36H0z" fill="url(#mk-card)" />
      <g data-s="card-ui">
        <g transform="translate(29 27)" fill={copper}>
          <Mark r={13} gap={4.4} dot={2.2} />
        </g>
        <rect x={52} y={18} width={74} height={7} rx={3.5} fill="#FFFFFF" />
        <rect x={52} y={31} width={46} height={5} rx={2.5} fill="#A9B8C8" />
        <path d={heart} transform="translate(197 27) scale(1.2)" fill={copper} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${29 + i * 42} 85)`}>
          <g data-s="slot">
            <circle r={16} fill={mist} stroke={line} strokeWidth={2} strokeDasharray="4 4" />
          </g>
          <g data-s="stamp">
            <circle r={17} fill={i === 4 ? ink : copper} />
            {i === 4 ? <g transform="scale(.9)" stroke={peach}><rect x={-9} y={-2} width={18} height={11} rx={2} strokeWidth={2.2} /><path d="M-11-2h22M0-2v11M0-3c-3-7-9-3-5 0zM0-3c3-7 9-3 5 0z" strokeWidth={2.2} strokeLinejoin="round" /></g> : <path d={star} fill="#FFFFFF" />}
          </g>
        </g>
      ))}
      <g data-s="card-ui">
        <rect x={13} y={113} width={148} height={7} rx={3.5} fill={mist} />
        <rect x={13} y={113} width={92} height={7} rx={3.5} fill={copper} />
        <rect x={174} y={111} width={39} height={11} rx={5.5} fill={ink} />
      </g>
      <clipPath id="mk-card-clip"><rect width={226} height={134} rx={18} /></clipPath>
      <g clipPath="url(#mk-card-clip)">
        <path data-s="shine" data-w={226} d="M-70 0h38l-32 134h-38z" fill="#F2B48F" fillOpacity={0.45} />
      </g>
    </g>
  )
}

// The four features of the page, floating round the scene, each tied to what it belongs to.
const TILES = [
  { Icon: icons.CampaignIcon, cx: 96, cy: 112, tie: "M96 150V238H124" },
  { Icon: icons.ReportingIcon, cx: 550, cy: 66, tie: "M512 66H470" },
  { Icon: icons.MarketingIcon, cx: 64, cy: 372, tie: "M64 410V448" },
  { Icon: icons.SegmentIcon, cx: 298, cy: 612, tie: "M336 612Q380 612 412 584" },
]

// The sparks thrown out of the mouth when the megaphone first sounds (intro only): angle from level, and how far.
const SPARKS = [-78, -62, -49, -37, -26, -15, -4, 7, 19, 31, 44, 58].map((a, i) => {
  const rad = (a * Math.PI) / 180
  const d = i % 2 ? 215 : 150
  return { dx: Math.round(Math.cos(rad) * d), dy: Math.round(Math.sin(rad) * d), r: i % 3 ? 4 : 6.5 }
})

export function MarketingHeroArt() {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`

  return (
    <MarketingHeroIntro>
      <div className="relative aspect-[612/650] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <radialGradient id="mk-shadow"><stop stopColor="#030A13" stopOpacity=".7" /><stop offset="1" stopColor="#030A13" stopOpacity="0" /></radialGradient>
            <linearGradient id="mk-cone" x1="0" y1="-128" x2="0" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#FFD2B0" /><stop offset=".46" stopColor="#DF9770" /><stop offset="1" stopColor="#8F4F2F" /></linearGradient>
            <linearGradient id="mk-band" x1="0" y1="-110" x2="0" y2="110" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF" /><stop offset=".5" stopColor="#F1F5F9" /><stop offset="1" stopColor="#9DB0C3" /></linearGradient>
            <linearGradient id="mk-inside" x2="1" y2="1"><stop stopColor="#5A2F1B" /><stop offset="1" stopColor="#B9714A" /></linearGradient>
            <linearGradient id="mk-housing" x2="0" y2="1"><stop stopColor="#3A79A9" /><stop offset="1" stopColor="#0F2F4C" /></linearGradient>
            <linearGradient id="mk-card" x2="1" y2="1"><stop stopColor="#0F2F4C" /><stop offset="1" stopColor="#2C6391" /></linearGradient>
            <clipPath id="mk-cone-clip"><path d={CONE} /></clipPath>
          </defs>

          {/* The mark printed across the floor */}
          <g data-s="floor" transform="matrix(.866 .5 -.866 .5 350 500)" fill="#F2B48F" fillOpacity={0.17}>
            <Mark r={240} gap={22} dot={4.6} />
          </g>
          <ellipse data-s="shadow" cx={262} cy={440} rx={170} ry={36} fill="url(#mk-shadow)" />
          <ellipse data-s="shadow" cx={440} cy={514} rx={190} ry={98} fill="url(#mk-shadow)" />

          {/* Trails to the chosen customers, behind the megaphone so they come out from it */}
          {TRAILS.map((d, i) => (
            // The mask is what lets the intro draw the dotted trail out
            <g key={d} mask={`url(#mk-trail-${i})`}>
              <mask id={`mk-trail-${i}`} maskUnits="userSpaceOnUse" x={0} y={0} width={FW} height={FH}>
                <path data-s="trace" d={d} pathLength={1} strokeDasharray="1 2" stroke="#fff" strokeWidth={20} />
              </mask>
              <path d={d} stroke={copper} strokeWidth={5} strokeLinecap="round" strokeDasharray="0 13" />
            </g>
          ))}

          {/* The shockwave and sparks of the first shout (intro only) */}
          <g transform={HORN}>
            {[0, 1, 2].map((i) => <ellipse key={i} data-s="blast" cx={150} rx={46} ry={128} stroke={i === 1 ? peach : copper} strokeWidth={3} opacity={0} />)}
          </g>

          <g data-s="horn">
            <g className="animate-shout [transform-origin:150px_270px] motion-reduce:animate-none">
              <Megaphone />
            </g>
          </g>

          {/* Sound arcs, rippling out of the mouth */}
          <g transform={HORN} stroke={copper} strokeLinecap="round">
            {["M196-56q27 56 0 112", "M219-79q40 79 0 158", "M242-101q52 101 0 202"].map((d, i) => (
              <g key={d} data-s="arc">
                <path d={d} strokeWidth={9 - i * 2} className="animate-blare motion-reduce:animate-none" style={{ animationDelay: `${i * 0.18 - 1.5}s` }} />
              </g>
            ))}
          </g>

          {SPARKS.map((s, i) => (
            <circle key={i} data-s="spark" data-dx={s.dx} data-dy={s.dy} cx={MOUTH[0] + 24} cy={MOUTH[1] - 8} r={s.r} fill={i % 2 ? peach : copper} opacity={0} />
          ))}

          {AUDIENCE.map((c) => <Person key={`${c.x},${c.y}`} {...c} />)}

          {/* Messages ride the trails; each fades as it lands and the customer reacts */}
          <g data-s="traffic" className="motion-reduce:hidden">
            {TRAILS.map((d, i) => (
              <g key={d} opacity={0}>
                <animateMotion path={d} dur="4.5s" begin={`${FIRST + i * GAP}s`} repeatCount="indefinite" calcMode="spline" keyPoints="0;1;1" keyTimes="0;.45;1" keySplines=".45 0 .35 1;0 0 1 1" />
                <animate attributeName="opacity" dur="4.5s" begin={`${FIRST + i * GAP}s`} repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;.06;.4;.47;1" />
                <circle r={23} fill="#030A13" fillOpacity={0.25} cy={4} />
                <circle r={23} fill="#FFFFFF" />
                <g transform="scale(1.15)">{MESSAGES[i]}</g>
              </g>
            ))}
          </g>
          {AUDIENCE.filter((c) => c.wave !== undefined).map((c) => (
            <g key={c.wave} transform={`translate(${c.x + 2} ${c.y - 80})`}>
              <g data-s="lit">
                <g className="origin-bottom animate-react [transform-box:fill-box] motion-reduce:animate-none" style={{ animationDelay: `${FIRST + c.wave! * GAP}s` }}>
                  <path d="M0 21l-7-8h14z" fill="#FFFFFF" />
                  <circle r={17} fill="#FFFFFF" />
                  <path d={heart} transform="translate(0 -1) scale(1.15)" fill={copper} />
                </g>
              </g>
            </g>
          ))}

          <g data-s="loyalty">
            <g className="animate-float motion-reduce:animate-none" style={{ animationDelay: "-2s" }}>
              <LoyaltyCard />
            </g>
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
              style={{ animationDelay: `${-i * 0.9}s` }}
            >
              {/* The delay starts the icon assembling just as the intro pops its tile */}
              <Icon className="h-auto w-[64%] text-navy-900" delay={2.7 + i * 0.12} />
            </div>
          </div>
        ))}
      </div>
    </MarketingHeroIntro>
  )
}
