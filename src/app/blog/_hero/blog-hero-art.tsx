import type { ReactNode } from "react"
import * as icons from "@/components/icons/product-icons"
import { BlogHeroIntro } from "./blog-hero-intro"
import { SPINE, leaf } from "./blog-hero-leaf"
import { Mark, Parcel } from "@/components/views/hero-animation/hero-scene"
import { IconTiles, layers } from "@/components/views/hero-animation/hero-parts"
import { Store } from "@/components/views/hero-animation/hero-parts"

// Blog hero art: "Latest from Bleaum". A thick open magazine whose pages keep turning, each picturing what a post is
// about (delivery, online store, inventory, point of sale), and a paper plane carrying the news out. Wordless: the
// headlines are bars, so it adds no copy. Its own silhouette: not the open box, jigsaw, platform, tablet, web store,
// megaphone, card terminal, city slab, magnifying glass, shield or stock rack.
// Crisp, with solid sides and no soft shadows or glows, like the other heroes.
// On load the scene builds itself: blog-hero-intro.tsx animates the data-s hooks (keep them off elements that have
// their own transform attribute or CSS animation).
const FW = 612
const FH = 504

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"
const mist = "#EAF0F6"
const line = "#C9D5E1"
const slate = "#53687F"

const STACK = 12 // how thick the pages are
const BOARD = 10 // how thick the cover is

// ── The four pictures, each in a 170 × 92 frame ──
const Delivery = () => (
  <>
    <rect y={72} width={170} height={20} fill="#0B2540" />
    <path d="M6 83H166" stroke={copper} strokeWidth={2.5} strokeDasharray="10 9" />
    <g data-s="van">
      {layers(5).map((k) => <rect key={k} x={36 + k} y={34 - k} width={56} height={36} rx={4} fill="#8FA3B8" />)}
      <rect x={36} y={34} width={56} height={36} rx={4} fill="#FFFFFF" />
      <path d="M92 46h17l13 14v10H92z" fill={copper} />
      <path d="M97 51h10l8 9H97z" fill={ink} />
      <rect x={45} y={46} width={30} height={6} rx={3} fill={copper} />
      {[52, 107].map((x) => (
        <g key={x}>
          <circle cx={x} cy={72} r={9} fill={ink} stroke={mist} strokeWidth={2} />
          <circle cx={x} cy={72} r={3} fill="#8FA3B8" />
        </g>
      ))}
    </g>
    <path d="M145 52s-12-11-12-21a12 12 0 0 1 24 0c0 10-12 21-12 21z" fill={peach} />
    <circle cx={145} cy={31} r={4.5} fill="#A9643F" />
  </>
)

const Shop = () => (
  <>
    <g transform="translate(60 66) scale(.78) translate(-60 -66)">
      <Store x={60} y={66} />
    </g>
    {layers(4).map((k) => <rect key={k} x={112 + k} y={14 + k} width={38} height={66} rx={8} fill="#6F849B" />)}
    <rect x={112} y={14} width={38} height={66} rx={8} fill="#FFFFFF" />
    <rect x={117} y={22} width={28} height={26} rx={3} fill="#2C6391" />
    <rect x={117} y={53} width={28} height={5} rx={2.5} fill={line} />
    <rect x={117} y={64} width={28} height={10} rx={5} fill={copper} />
  </>
)

const Stock = () => (
  <>
    {/* hero-iso.ts puts its origin at (330, 262) */}
    <g transform="translate(-258 -204)">
      <Parcel x={2} y={-24} w={30} h={26} />
      <Parcel x={-26} y={6} w={30} h={26} />
      <Parcel x={6} y={8} w={28} h={24} />
      <Parcel x={9} y={11} z={24} w={22} h={18} />
    </g>
    {[34, 22, 12].map((w, i) => (
      <g key={w}>
        <rect x={122} y={26 + i * 16} width={36} height={8} rx={4} fill="#0B2540" />
        <rect x={122} y={26 + i * 16} width={w} height={8} rx={4} fill={i === 2 ? copper : mist} />
      </g>
    ))}
  </>
)

const Till = () => (
  <>
    <path d="M70 66h20l4 14H66z" fill="#8FA3B8" />
    <rect x={54} y={78} width={52} height={7} rx={3.5} fill={mist} />
    {layers(5).map((k) => <rect key={k} x={36 + k} y={10 + k} width={88} height={58} rx={7} fill="#6F849B" />)}
    <rect x={36} y={10} width={88} height={58} rx={7} fill="#FFFFFF" />
    <rect x={42} y={16} width={76} height={46} rx={3} fill={ink} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={47 + (i % 3) * 23} y={21 + Math.floor(i / 3) * 14} width={19} height={10} rx={2} fill={i === 4 ? copper : "#2C6391"} />)}
    <rect x={47} y={50} width={65} height={7} rx={3.5} fill={peach} />
    <path d="M134 24h24v42l-4-3-4 3-4-3-4 3-4-3-4 3z" fill="#FFFFFF" />
    {[32, 40, 48].map((y) => <path key={y} d={`M139 ${y}h14`} stroke={slate} strokeWidth={2.5} strokeLinecap="round" />)}
  </>
)

// A page's print: its picture over a headline and a few lines of text.
function Print({ picture, ends }: { picture: ReactNode; ends: number[] }) {
  return (
    <>
      <rect width={170} height={92} rx={10} fill="#143C5D" />
      {picture}
      {[[104, 11], [121, 11], [143, 6], [156, 6], [169, 6]].map(([y, h], i) => (
        <rect key={y} data-s="line" y={y} width={ends[i]} height={h} rx={h / 2} fill={i < 2 ? ink : line} />
      ))}
    </>
  )
}

// Two spreads, four posts: what shows on the left and on the right.
const LEFT = [
  { picture: <Delivery />, ends: [152, 98, 170, 158, 114] },
  { picture: <Stock />, ends: [140, 112, 170, 150, 130] },
]
const RIGHT = [
  { picture: <Shop />, ends: [136, 104, 170, 162, 96] },
  { picture: <Till />, ends: [158, 86, 170, 146, 122] },
]
// Where the print lies on each page, leaning the way the page does.
const ON_LEFT = "translate(100 166) skewY(3)"
const ON_RIGHT = "translate(342 175) skewY(-3)"

// Both spreads' prints for one place. Only the first shows until the intro starts turning pages.
const Prints = ({ hook, set, at, hidden }: { hook: string; set: typeof LEFT; at: string; hidden?: boolean }) => (
  <g transform={at}>
    {set.map((print, i) => (
      <g key={i} data-s={hook} opacity={i || hidden ? 0 : 1}>
        <Print {...print} />
      </g>
    ))}
  </g>
)

// One half of the cover and the pages stacked on it. `turn` 0 is the right half, 1 the left.
function Half({ turn }: { turn: 0 | 1 }) {
  const page = leaf(turn)
  // The cover reaches a little past the pages.
  const out = `translate(${SPINE} 285) scale(1.05 1.04) translate(${-SPINE} -285)`
  return (
    <>
      {layers(BOARD).map((k) => <path key={k} d={page} transform={`translate(0 ${STACK + k}) ${out}`} fill={k === BOARD ? "#B9714A" : "#7A3F23"} />)}
      <path d={page} transform={`translate(0 ${STACK}) ${out}`} fill={copper} />
      {layers(STACK).map((k) => <path key={k} d={page} transform={`translate(0 ${k})`} fill={k % 3 ? "#DCE4EC" : "#9DB0C3"} />)}
      <path d={page} fill="#FFFFFF" stroke="#B4C4D3" strokeWidth={1.5} />
    </>
  )
}

// A paper plane, nose to the right.
const Plane = () => (
  <g data-s="plane">
    <path d="M492 62L434 40l14 22z" fill="#FFFFFF" />
    <path d="M492 62L448 62l-14 22z" fill="#B7C6D5" />
    <path d="M448 62l-4 16 12-13z" fill="#8FA3B8" />
    <path d="M492 62h-44" stroke={copper} strokeWidth={3} strokeLinecap="round" />
  </g>
)

// The four posts' subjects, set round the magazine.
const TILES = [
  { Icon: icons.DeliveryIcon, cx: 66, cy: 90, tie: "M66 128Q68 146 86 150" },
  { Icon: icons.StoreIcon, cx: 546, cy: 90, tie: "M546 128Q544 146 526 150" },
  { Icon: icons.InventoryIcon, cx: 78, cy: 462, tie: "M116 462Q150 452 158 392" },
  { Icon: icons.PosIcon, cx: 534, cy: 462, tie: "M496 462Q462 452 454 392" },
]

export function BlogHeroArt() {
  return (
    <BlogHeroIntro>
      <div className="relative aspect-[612/504] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          {/* The mark printed across the floor under the magazine */}
          <g data-s="floor" transform={`matrix(.866,.5,-.866,.5,${SPINE},338)`} fill={peach} fillOpacity={0.22}>
            <Mark r={196} gap={23} dot={4.6} />
          </g>
          {TILES.map((t) => (
            <path key={t.tie} data-s="tie" d={t.tie} stroke={copper} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0 6" />
          ))}

          <g data-s="book">
            {/* The ribbon marking the place */}
            <path data-s="ribbon" d={`M${SPINE - 4} 408h20v70l-10-12-10 12z`} fill="#2C6391" />
            <g data-s="half-left">
              <Half turn={1} />
              <Prints hook="under-left" set={LEFT} at={ON_LEFT} />
            </g>
            <g data-s="half-right">
              <Half turn={0} />
              <Prints hook="under-right" set={RIGHT} at={ON_RIGHT} />
            </g>
            <path d={`M${SPINE} 170V400`} stroke="#9DB0C3" strokeWidth={3} strokeLinecap="round" />
            {/* The page in the air: its front prints turn into its back prints on the way over */}
            <g data-s="flipper" opacity={0}>
              <path data-s="leaf" d={leaf(0)} fill="#FFFFFF" stroke="#8FA3B8" strokeWidth={2} />
              <g data-s="front">
                <Prints hook="flip-front" set={RIGHT} at={ON_RIGHT} hidden />
              </g>
              <g data-s="back">
                <Prints hook="flip-back" set={LEFT} at={ON_LEFT} hidden />
              </g>
            </g>
          </g>

          {/* The news on its way out */}
          <path data-s="trail" d="M306 156C262 104 300 44 366 52S420 62 463 62" stroke={copper} strokeWidth={4} strokeLinecap="round" strokeDasharray="0 10" />
          <Plane />
        </svg>
        <IconTiles tiles={TILES} width={FW} height={FH} delay={2.4} />
      </div>
    </BlogHeroIntro>
  )
}
