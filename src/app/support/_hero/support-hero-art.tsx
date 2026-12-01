import * as icons from "@/components/icons/product-icons"
import { IconTiles, layers } from "@/components/views/hero-animation/hero-parts"
import { Mark } from "@/components/views/hero-animation/hero-scene"
import { SupportHeroIntro } from "./support-hero-intro"

// Support hero art: "connect with support". A big solid headset with the Bleaum mark inside its arch. The page's two
// ways in stand beside it, a ringing phone (call us) and an envelope (email us): each reaches the headset, is
// answered and gets a tick. The tiles are the support hours and the emergency line.
// No chat bubbles: no chat tool is live (see the note in support/page.tsx).
// Wordless on purpose, so it adds no copy. Its own silhouette: not the open box (Home), jigsaw, platform, tablet,
// web store, megaphone, card terminal, city slab, magnifying glass, shield, stock rack, magazine, coin, clipboard
// or staircase. Crisp, with solid sides and no soft shadows or glows, like the other heroes.
// On load the scene builds itself: support-hero-intro.tsx animates the data-s hooks (keep them off elements that have
// their own transform attribute or CSS animation).
const FW = 612
const FH = 560

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"

// A rounded slab seen slightly from the side: its face over a solid edge stepping down to the right.
type SlabProps = { x: number; y: number; w: number; h: number; r: number; face: string; side?: string; rim?: string; depth?: number }
function Solid({ x, y, w, h, r, face, side = "#6F849B", rim = "#B4C4D3", depth = 10 }: SlabProps) {
  const shape = { x, y, width: w, height: h, rx: r }
  return (
    <>
      {layers(depth).map((k) => <rect key={k} {...shape} x={x + k * 0.9} y={y + k * 0.7} fill={k === depth ? rim : side} />)}
      <rect {...shape} fill={face} />
    </>
  )
}

const BAND = "M162 262C162 146 222 70 306 70S450 146 450 262"

// The headband: a copper arch with solid sides, padded across the top.
function Band() {
  const stroke = { d: BAND, strokeLinecap: "round" as const }
  const pad = { ...stroke, pathLength: 100, strokeDasharray: "0 34 32 34", strokeWidth: 42 }
  return (
    <g data-s="band">
      {layers(12).map((k) => <path key={k} {...stroke} transform={`translate(${k * 0.8} ${k * 0.6})`} stroke={k === 12 ? "#C47D56" : "#8F5334"} strokeWidth={28} />)}
      <path {...stroke} stroke="url(#su-copper)" strokeWidth={28} />
      <path {...stroke} transform="translate(-3 -6)" stroke={peach} strokeOpacity={0.75} strokeWidth={5} />
      {layers(10).map((k) => <path key={k} {...pad} transform={`translate(${k * 0.8} ${k * 0.6})`} stroke={k === 10 ? "#B4C4D3" : "#6F849B"} />)}
      <path {...pad} stroke="#F8FAFC" />
      <path {...pad} strokeDasharray="0 36 28 36" strokeWidth={3} transform="translate(0 7)" stroke="#C9D5E1" />
    </g>
  )
}

// One ear cup: the dark cushion peeking out on the inner side, then the copper shell with the mark on it.
function Cup({ cx, inner, hook }: { cx: number; inner: 1 | -1; hook: string }) {
  const shell = { x: cx - 43, y: 240, width: 86, height: 146, rx: 42 }
  return (
    <g data-s={hook}>
      <Solid x={cx + inner * 45 - 22} y={252} w={44} h={122} r={22} face="#2C6391" side="#163D5F" rim="#3A79A9" />
      <Solid x={shell.x} y={shell.y} w={shell.width} h={shell.height} r={shell.rx} face="url(#su-copper)" side="#8F5334" rim="#C47D56" depth={14} />
      <rect x={shell.x + 11} y={shell.y + 11} width={shell.width - 22} height={shell.height - 22} rx={31} stroke={peach} strokeOpacity={0.75} strokeWidth={3} />
      <g transform={`translate(${cx} 313)`} fill="#FFFFFF">
        <Mark r={24} gap={8} dot={4.4} />
      </g>
      <rect data-s="flash" {...shell} fill="#FFF3E6" opacity={0} />
    </g>
  )
}

const BOOM = "M150 372C150 440 188 466 262 466"
// Three arcs of sound leaving the mic, nearest first.
const VOICE = [20, 36, 52].map((r) => {
  const [dx, dy] = [r * 0.669, r * 0.743]
  return `M${336 + dx} ${466 - dy}A${r} ${r} 0 0 1 ${336 + dx} ${466 + dy}`
})

function Mic() {
  return (
    <>
      <g data-s="boom">
        {layers(8).map((k) => <path key={k} d={BOOM} transform={`translate(${k * 0.8} ${k * 0.6})`} stroke={k === 8 ? "#B4C4D3" : "#6F849B"} strokeWidth={14} strokeLinecap="round" />)}
        <path d={BOOM} stroke="#E2E8F0" strokeWidth={14} strokeLinecap="round" />
        <Solid x={250} y={444} w={84} h={44} r={22} face="#F8FAFC" />
        <rect x={264} y={444} width={12} height={44} fill={copper} />
        <path d="M290 456v20M302 454v24M314 456v20" stroke="#6F849B" strokeWidth={4} strokeLinecap="round" />
      </g>
      {VOICE.map((d, i) => <path key={d} data-s="voice" d={d} stroke={copper} strokeWidth={6} strokeLinecap="round" opacity={1 - i * 0.28} />)}
    </>
  )
}

// The mark lit inside the arch, in a slowly turning dotted ring.
function Badge() {
  return (
    <g data-s="badge">
      <g data-s="orbit">
        <circle cx={306} cy={238} r={74} stroke={peach} strokeOpacity={0.7} strokeWidth={4} strokeLinecap="round" strokeDasharray="0 12.9" />
      </g>
      <g data-s="beat">
        <Solid x={248} y={180} w={116} h={116} r={58} face="url(#su-badge)" side="#0F2F4C" rim="#245781" />
        <circle cx={306} cy={238} r={50} stroke={copper} strokeWidth={3} />
        <g transform="translate(306 238)" fill={peach}>
          <Mark r={38} gap={10.5} dot={6} />
        </g>
      </g>
      <circle data-s="pulse" cx={306} cy={238} r={60} stroke={copper} strokeWidth={4} opacity={0} />
    </g>
  )
}

const HANDSET = "M12 7h6.5l4 10.5-5.5 4a24 24 0 0 0 9.5 9.5l4-5.5L41 29.5V36a5 5 0 0 1-5 5C20 40 8 28 7 12a5 5 0 0 1 5-5z"
const RINGS = ["M-62 -80A16 16 0 0 1 -46 -96", "M-76 -80A30 30 0 0 1 -46 -110", "M46 -96A16 16 0 0 1 62 -80", "M46 -110A30 30 0 0 1 76 -80"]

// Call us: a phone ringing.
function Phone() {
  return (
    <g transform="translate(86 466) rotate(-10)">
      <g data-s="phone">
        <g data-s="shake">
          <Solid x={-46} y={-80} w={92} h={160} r={18} face="#F8FAFC" />
          <rect x={-38} y={-71} width={76} height={142} rx={12} fill="#16324D" />
          <rect x={-13} y={-65} width={26} height={5} rx={2.5} fill="#F8FAFC" />
          <circle cy={-30} r={20} fill="#2C6391" />
          <circle cy={-36} r={7.5} fill={peach} />
          <path d="M-12 -18a12 10 0 0 1 24 0z" fill={peach} />
          <rect x={-25} y={-1} width={50} height={6} rx={3} fill="#FFFFFF" fillOpacity={0.85} />
          <rect x={-17} y={11} width={34} height={5} rx={2.5} fill="#FFFFFF" fillOpacity={0.4} />
          <circle cy={43} r={21} fill={copper} />
          <path d={HANDSET} transform="translate(0 43) scale(.55) translate(-24 -24)" fill={ink} />
        </g>
        {RINGS.map((d) => <path key={d} data-s="ring" d={d} stroke={copper} strokeWidth={5} strokeLinecap="round" />)}
      </g>
    </g>
  )
}

// Email us: an envelope, the message lifting out of it.
function Envelope() {
  return (
    <g transform="translate(516 480) rotate(8)">
      <g data-s="mail">
        <Solid x={-70} y={-47} w={140} h={94} r={12} face="#AFC0D0" />
        <g data-s="letter">
          <rect x={-55} y={-70} width={110} height={90} rx={8} fill="#FFFFFF" />
          <rect x={-40} y={-57} width={46} height={7} rx={3.5} fill={copper} />
          <path d="M-40 -39H40M-40 -27H22" stroke="#8FA7BD" strokeWidth={5} strokeLinecap="round" />
        </g>
        <path d="M-70 -41L0 14L70 -41V35a12 12 0 0 1 -12 12H-58a12 12 0 0 1 -12 -12z" fill="#F8FAFC" />
        <path d="M-65 43L-17 3M65 43L17 3" stroke="#C9D5E1" strokeWidth={3} strokeLinecap="round" />
        <circle cy={16} r={13} fill={copper} />
        <circle cy={16} r={5} fill={peach} />
      </g>
    </g>
  )
}

// What travels to the headset. (x, y) is where it starts and (tx, ty) the ear cup it reaches.
function Packet({ x, y, tx, ty, mail }: { x: number; y: number; tx: number; ty: number; mail?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-s="packet" data-x={tx - x} data-y={ty - y} opacity={0}>
        {mail ? (
          <>
            <rect x={-19} y={-13} width={38} height={26} rx={5} fill="#FFFFFF" stroke={copper} strokeWidth={3} />
            <path d="M-16 -9L0 3L16 -9" stroke={copper} strokeWidth={3} strokeLinejoin="round" />
          </>
        ) : (
          <>
            <circle r={17} fill={copper} stroke={peach} strokeWidth={3} />
            <path d={HANDSET} transform="scale(.45) translate(-24 -24)" fill={ink} />
          </>
        )}
      </g>
    </g>
  )
}

// Answered.
function Tick({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-s="tick">
        <circle r={19} fill={copper} stroke={peach} strokeWidth={3} />
        <path d="M-8 1l6 6 11-12" stroke={ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  )
}

const TILES = [
  { Icon: icons.StopwatchIcon, cx: 76, cy: 108 },
  { Icon: icons.EmergencyIcon, cx: 536, cy: 108 },
]

export function SupportHeroArt() {
  return (
    <SupportHeroIntro>
      <div className="relative aspect-[612/560] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            {/* In art units, so the band's stroke and both shells share one light */}
            <linearGradient id="su-copper" gradientUnits="userSpaceOnUse" x1="110" y1="60" x2="500" y2="390"><stop stopColor="#F6C2A0" /><stop offset=".5" stopColor="#DF9770" /><stop offset="1" stopColor="#C47D56" /></linearGradient>
            <linearGradient id="su-badge" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2C6391" /><stop offset="1" stopColor="#163D5F" /></linearGradient>
          </defs>

          <Badge />
          <Band />
          <Mic />
          <Cup cx={155} inner={1} hook="cupL" />
          <Cup cx={457} inner={-1} hook="cupR" />
          <Phone />
          <Envelope />
          <Packet x={94} y={394} tx={155} ty={313} />
          <Packet x={512} y={424} tx={457} ty={313} mail />
          <Tick x={116} y={394} />
          <Tick x={584} y={436} />
        </svg>
        <IconTiles tiles={TILES} width={FW} height={FH} delay={2} />
      </div>
    </SupportHeroIntro>
  )
}
