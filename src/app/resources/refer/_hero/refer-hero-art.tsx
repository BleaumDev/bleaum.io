import * as icons from "@/components/icons/product-icons"
import { Box, Mark } from "@/components/views/hero-animation/hero-scene"
import { IconTiles, layers } from "@/components/views/hero-animation/hero-parts"
import { ReferHeroIntro } from "./refer-hero-intro"
import { Store } from "@/components/views/hero-animation/hero-parts"

// Refer hero art: "spread the word, get paid". A big thick coin over the referral going round: the invitation leaves you
// for a friend's shop, the shop rings its first sale, and the reward flies back. A "$" is the only mark on it: no amount
// and no words, so it adds no copy (website-updates/refer.md #115 leaves the offer to the business). Its own silhouette:
// not the open box, jigsaw, platform, tablet, web store, megaphone, card terminal, city slab, magnifying glass, shield,
// stock rack or magazine.
// Crisp, with solid sides and no soft shadows or glows, like the other heroes.
// On load the scene builds itself: refer-hero-intro.tsx animates the data-s hooks (keep them off elements that have
// their own transform attribute or CSS animation).
const FW = 612
const FH = 544

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const line = "#C9D5E1"

const COIN = { x: 306, y: 232, r: 132 }
const THICK = 22
// The "$": its S and the stroke through it, round the coin's middle.
const DOLLAR = "M34-32C24-54-33-52-33-24C-33 6 35-6 35 24C35 54-26 54-37 30M0-68V68"

function Coin() {
  const { x, y, r } = COIN
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-s="coin">
        {/* "spin" flips it each time a reward lands */}
        <g data-s="spin">
          {layers(THICK).map((k) => <circle key={k} cx={k * 0.9} cy={k * 0.6} r={r} fill={k === THICK ? "#C47D56" : k % 4 < 2 ? "#8F4F2F" : "#7A3F23"} />)}
          <circle r={r} fill="url(#rf-face)" />
          {/* The milled edge */}
          <circle r={r - 8} stroke="#A9643F" strokeWidth={9} strokeDasharray="3 8.5" />
          <circle r={r - 22} fill="url(#rf-inner)" stroke={peach} strokeWidth={3} />
          <circle r={r - 31} stroke="#A9643F" strokeWidth={2.5} strokeDasharray="0 11" strokeLinecap="round" />
          {[...layers(8), 0].map((k) => (
            <path key={k} data-s="dollar" d={DOLLAR} transform={`translate(${k * 0.9} ${k * 0.8})`} pathLength={1} strokeDasharray="1 2" stroke={k ? "#7A3F23" : "#FFFFFF"} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          <g clipPath="url(#rf-clip)">
            <path data-s="shine" d="M-240-150h56l-110 300h-56z" fill="#FFFFFF" fillOpacity={0.38} />
          </g>
          <path d="M-104-52A116 116 0 0 1-38-110" stroke="#FFFFFF" strokeOpacity={0.75} strokeWidth={5} strokeLinecap="round" />
        </g>
        <clipPath id="rf-clip"><circle r={r - 22} /></clipPath>
      </g>
    </g>
  )
}

// A coin lying flat, its base centred on (x, y).
const FlatCoin = ({ x, y }: { x: number; y: number }) => (
  <>
    <path d={`M${x - 27} ${y - 10}v10a27 11 0 0 0 54 0v-10z`} fill="#A9643F" />
    <ellipse cx={x} cy={y - 10} rx={27} ry={11} fill="#F2B48F" />
    <ellipse cx={x} cy={y - 10} rx={17} ry={6.5} stroke="#C47D56" strokeWidth={2.5} />
  </>
)

// Savings at the coin's feet, back piles first. The last coin of the tall pile drops in again with each reward.
const PILES = [
  { x: 244, y: 398, n: 2 },
  { x: 192, y: 420, n: 4 },
  { x: 422, y: 412, n: 3 },
  { x: 372, y: 434, n: 1 },
]

// You: someone on a plinth like the shop's, waving the good word along. hero-iso.ts puts its origin at (330, 262).
function You({ x, y }: { x: number; y: number }) {
  return (
    <g data-s="you">
      <g transform={`translate(${x - 330} ${y - 262})`}>
        <Box x={-32} y={-32} z={-9} w={64} d={64} h={9} f={["#5E7690", "#3A5069", "#2A3F58"]} />
      </g>
      <g transform={`translate(${x} ${y})`}>
        <path data-s="arm" d="M13-24L33-48" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
        <path d="M-18 2v-26a18 18 0 0 1 36 0V2a18 7 0 0 1-36 0z" fill="#FFFFFF" />
        <path d="M6-41a18 18 0 0 1 12 17V2c0 3-5 5.500-12 6.500z" fill="#C9D5E1" />
        <circle cy={-57} r={14} fill={peach} />
      </g>
    </g>
  )
}

// The invitation, and the reward on its way back. The roads they take: the intro moves them along these.
const OUT = "M130 470Q306 556 482 470"
const BACK = "M506 402C548 362 512 292 442 288"

const Envelope = () => (
  <g data-s="envelope">
    {layers(4).map((k) => <rect key={k} x={282 + k} y={497 + k} width={48} height={32} rx={5} fill="#6F849B" />)}
    <rect x={282} y={497} width={48} height={32} rx={5} fill="#FFFFFF" />
    <path d="M285 501l21 15 21-15" stroke="#8FA3B8" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={306} cy={516} r={6} fill={copper} />
  </g>
)

// The friend's first sale: a receipt with a tick.
const Receipt = () => (
  <g data-s="receipt">
    <path d="M556 346h42v58l-5.250-4-5.250 4-5.250-4-5.250 4-5.250-4-5.250 4-5.250-4-5.250 4z" fill="#FFFFFF" />
    {[358, 368, 378].map((y, i) => <path key={y} d={`M564 ${y}h${[26, 18, 22][i]}`} stroke={line} strokeWidth={4} strokeLinecap="round" />)}
    <g data-s="sold">
      <circle cx={596} cy={346} r={13} fill={ink} stroke="#FFFFFF" strokeWidth={2.5} />
      <path d="M590 346l4 4 8-8.500" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
)

const SPARKS = [[150, 168], [306, 66], [470, 158], [158, 330]]

// Passing it on, the form, and the two kinds of referral: point of sale and ecommerce.
const TILES = [
  { Icon: icons.ReferIcon, cx: 86, cy: 84, tie: "M124 84Q176 88 211 138" },
  { Icon: icons.SopsIcon, cx: 526, cy: 84, tie: "M488 84Q436 88 401 138" },
  { Icon: icons.PosIcon, cx: 62, cy: 262, tie: "M100 262H177" },
  { Icon: icons.StoreIcon, cx: 550, cy: 226, tie: "M512 226H459" },
]

export function ReferHeroArt() {
  return (
    <ReferHeroIntro>
      <div className="relative aspect-[612/544] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="rf-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFD2B0" /><stop offset=".5" stopColor="#DF9770" /><stop offset="1" stopColor="#A9643F" /></linearGradient>
            <linearGradient id="rf-inner" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F2B48F" /><stop offset="1" stopColor="#C47D56" /></linearGradient>
          </defs>

          {/* The mark printed across the floor */}
          <g data-s="floor" transform="matrix(.866,.5,-.866,.5,306,404)" fill={peach} fillOpacity={0.22}>
            <Mark r={200} gap={23} dot={4.6} />
          </g>
          {TILES.map((t) => (
            <path key={t.tie} data-s="tie" d={t.tie} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
          ))}
          <path data-s="road" data-road="out" d={OUT} stroke={peach} strokeWidth={4} strokeLinecap="round" strokeDasharray="0 11" />
          <path data-s="road" data-road="back" d={BACK} stroke={copper} strokeWidth={4} strokeLinecap="round" strokeDasharray="0 11" />

          <Coin />

          {SPARKS.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? 0.7 : 1})`}>
              <path data-s="spark" d="M0-13Q2-2 13 0Q2 2 0 13Q-2 2-13 0Q-2-2 0-13z" fill={i % 2 ? copper : peach} />
            </g>
          ))}

          {PILES.map((pile, p) =>
            Array.from({ length: pile.n }, (_, i) => (
              <g key={`${p},${i}`} data-s="saved">
                <g data-s={p === 1 && i === pile.n - 1 ? "latest" : undefined}>
                  <FlatCoin x={pile.x} y={pile.y - i * 11} />
                </g>
              </g>
            )),
          )}

          <You x={88} y={486} />
          {/* The friend's shop, drawn a size up */}
          <g transform="translate(524 486) scale(1.2) translate(-524 -486)">
            <g data-s="friend">
              <Store x={524} y={486} />
            </g>
          </g>

          <Receipt />
          <Envelope />
          {[0, 1, 2].map((i) => (
            <g key={i} data-s="reward" opacity={0}>
              <circle cx={473} cy={316} r={13} fill="#A9643F" />
              <circle cx={471} cy={314} r={13} fill="#F2B48F" />
              <path d="M475 310c-1.500-3-8-2.500-8 1s8 2.500 8 6-6.500 4-8 1M471 305v18" stroke="#7A3F23" strokeWidth={2.2} strokeLinecap="round" />
            </g>
          ))}
        </svg>
        <IconTiles tiles={TILES} width={FW} height={FH} delay={2.5} />
      </div>
    </ReferHeroIntro>
  )
}
