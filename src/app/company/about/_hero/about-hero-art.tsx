import type { ReactNode } from "react"
import * as icons from "@/components/icons/product-icons"
import { IconTiles, Store } from "@/components/views/hero-animation/hero-parts"
import { Box, Mark, Parcel } from "@/components/views/hero-animation/hero-scene"
import { P, floorM, pts } from "@/components/views/hero-animation/hero-iso"
import { AboutHeroIntro } from "./about-hero-intro"

// About hero art: "the climb". The company's story as a solid staircase: the paperwork it started in, a first shop,
// many shops, and a Bleaum flag at the top, with someone walking up. The tiles are what the hero line names
// (compliance, inventory, growth) and its support figure.
// Wordless on purpose, so it adds no copy. Its own silhouette: not the open box (Home), jigsaw (Integrations),
// platform, tablet, web store, megaphone, card terminal, city slab, magnifying glass, shield, stock rack, magazine,
// coin or clipboard. Crisp, with solid sides and no soft shadows or glows, like the other heroes.
// On load the scene builds itself: about-hero-intro.tsx animates the data-s hooks (keep them off elements that have
// their own transform attribute or CSS animation).
const FW = 612
const FH = 580
const ORIGIN = [39, 476] as const // where the bottom step's back corner lands in the art

const ink = "#0B1E31"
const copper = "#DF9770"
const peach = "#FFE2C6"

const A = 168 // how wide the stairs are (x)
const D = 112 // how deep one step is (y); each next step is one D farther back
// Bottom step first. f: top, front riser, side. The top step is copper: it is where the climb is heading.
const STEPS = [
  { h: 30, f: ["#4C7FA8", "#245781", "#163D5F"], edge: "#8DB6D6" },
  { h: 74, f: ["#6F9CC0", "#2C6391", "#1A476D"], edge: "#B2D0E8" },
  { h: 118, f: ["#94B8D4", "#3A74A3", "#225580"], edge: "#D3E6F5" },
  { h: 162, f: ["#EFAF8A", "#C47D56", "#A9643F"], edge: peach },
] as const
const mid = (i: number) => -i * D - D / 2

// Where the climber stands on each step: along the right-hand side, clear of what is on the step.
const SPOTS = STEPS.map((s, i) => P(138, mid(i) + 14, s.h))
const REST = SPOTS[3]

// One step with what stands on it. The climber's intro reads each step's offset from the data-x / data-y on its flash.
function Step({ i, children }: { i: number; children: ReactNode }) {
  const { h, f, edge } = STEPS[i]
  const y = -(i + 1) * D
  return (
    <g data-s="step">
      <Box x={0} y={y} w={A} d={D} h={h} f={f} />
      <polygon data-s="land" data-x={SPOTS[i][0] - REST[0]} data-y={SPOTS[i][1] - REST[1]} points={pts([0, y, h], [A, y, h], [A, y + D, h], [0, y + D, h])} fill={edge} opacity={0} />
      <polyline points={pts([0, y + D, h], [A, y + D, h], [A, y, h])} stroke={edge} strokeWidth={2.5} strokeLinejoin="round" />
      {children}
    </g>
  )
}

// A flat sheet of figures: a grid with one cell flagged.
function Figures({ w, h }: { w: number; h: number }) {
  return (
    <>
      <path d={[1, 2, 3].map((k) => `M5 ${(h * k) / 4}h${w - 10}`).join("") + [1, 2].map((k) => `M${(w * k) / 3} 5v${h - 10}`).join("")} stroke="#8FA7BD" strokeWidth={2} />
      <rect x={w / 3 + 2} y={h / 4 + 2} width={w / 3 - 4} height={h / 4 - 4} rx={1.5} fill={copper} />
    </>
  )
}

const PAPER = ["#F8FAFC", "#C9D5E1", "#9FB3C6"] as const
const SKEW = [[0, 0], [5, 2], [-2, -3], [4, 1], [-4, 3], [3, -2], [0, 1]] as const

// Bottom step: where it started. An untidy pile of paperwork, loose sheets in the air, and stock to count.
function Paperwork() {
  const z = STEPS[0].h
  const [topX, topY] = SKEW[SKEW.length - 1]
  return (
    <g data-s="on0">
      {SKEW.map(([dx, dy], k) => <Box key={k} x={20 + dx} y={-96 + dy} z={z + k * 5} w={58} d={44} h={3.5} f={PAPER} />)}
      <g transform={floorM(20 + topX, -96 + topY, z + SKEW.length * 5 - 1.5)}>
        <Figures w={58} h={44} />
      </g>
      <Parcel x={34} y={-40} z={z} w={28} h={22} />
      <Parcel x={39} y={-36} z={z + 22} w={20} h={15} />
      <Parcel x={76} y={-46} z={z} w={22} h={18} />
      {[[6, -104, z + 66], [62, -74, z + 74]].map(([x, y, up]) => (
        <g key={x} data-s="sheet">
          <g transform={floorM(x, y, up)}>
            <rect width={34} height={26} rx={2} fill="#F8FAFC" />
            <Figures w={34} h={26} />
          </g>
        </g>
      ))}
    </g>
  )
}

// A shop standing on a step, its slab's underside on the step's top.
function Shop({ x, y, z, size, hook }: { x: number; y: number; z: number; size: number; hook: string }) {
  const [X, Y] = P(x, y, z + 9 * size)
  return (
    <g data-s={hook}>
      <g transform={`translate(${X} ${Y}) scale(${size})`}>
        <Store x={0} y={0} />
      </g>
    </g>
  )
}

// Third step: many shops, farthest first.
const MANY = [[34, -28], [34, 30], [94, -4]] as const

// Top step: the flag. It stands upright, facing the viewer, so the mark on it reads.
const [POLE_X, POLE_Y] = P(62, mid(3), STEPS[3].h + 10)
const POLE = 130
const CLOTH = "M0 0C34 -14 70 14 108 0V64C70 78 34 50 0 64z"

function Flag() {
  const top = POLE_Y - POLE
  return (
    <g data-s="on3">
      <Box x={46} y={mid(3) - 16} z={STEPS[3].h} w={32} d={32} h={10} f={["#F8FAFC", "#C9D5E1", "#9FB3C6"]} />
      <rect x={POLE_X - 4} y={top} width={8} height={POLE} rx={3} fill="#F8FAFC" />
      <rect x={POLE_X} y={top} width={4} height={POLE} rx={2} fill="#AFC0D0" />
      <g transform={`translate(${POLE_X + 4} ${top + 6})`}>
        <g data-s="flag">
          <g data-s="wave">
            <path d={CLOTH} transform="translate(4 5)" fill="#9FB3C6" />
            <path d={CLOTH} fill="#F8FAFC" />
            <g transform="translate(52 32)" fill={copper}>
              <Mark r={27} gap={7.8} dot={5.4} />
            </g>
          </g>
        </g>
      </g>
      <circle cx={POLE_X} cy={top - 4} r={8} fill={copper} />
      <circle cx={POLE_X - 2.5} cy={top - 6.5} r={2.5} fill={peach} />
      <circle data-s="burst" cx={POLE_X} cy={top - 4} r={16} stroke={copper} strokeWidth={4} opacity={0} />
    </g>
  )
}

// The one making the climb.
function Climber() {
  return (
    <g transform={`translate(${REST[0]} ${REST[1]})`}>
      <g data-s="climber">
        <ellipse rx={18} ry={7} fill={ink} fillOpacity={0.3} />
        <rect x={-9} y={-20} width={7.5} height={21} rx={3.5} fill={ink} />
        <rect x={1.5} y={-20} width={7.5} height={21} rx={3.5} fill="#1D4A70" />
        <rect x={-13} y={-47} width={26} height={31} rx={11} fill="#F8FAFC" />
        <path d="M3 -47h-1a11 11 0 0 1 11 11v9a11 11 0 0 1 -11 11H3z" fill="#C9D5E1" />
        <circle cy={-60} r={11.5} fill={peach} />
        <path d="M-11.5 -60a11.5 11.5 0 0 1 23 0c-7 1-12-2-14-6c-2 4-5 6-9 6z" fill={ink} />
        <rect x={9} y={-31} width={17} height={14} rx={3} fill={copper} />
        <path d="M13.5 -31v-2.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2.5" stroke={copper} strokeWidth={2.5} />
      </g>
    </g>
  )
}

const TILES = [
  { Icon: icons.ComplianceIcon, cx: 92, cy: 150 },
  { Icon: icons.InventoryIcon, cx: 232, cy: 70 },
  { Icon: icons.ReportingIcon, cx: 424, cy: 526 },
  { Icon: icons.SupportIcon, cx: 556, cy: 456 },
]

export function AboutHeroArt() {
  return (
    <AboutHeroIntro>
      <div className="relative aspect-[612/580] w-full" aria-hidden="true">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="absolute inset-0 size-full overflow-visible" fill="none">
          {/* The iso helpers draw round (330, 262); this puts that point on ORIGIN */}
          <g transform={`translate(${ORIGIN[0] - 330} ${ORIGIN[1] - 262})`}>
            <g data-s="base">
              <Box x={-8} y={-4 * D - 8} z={-10} w={A + 16} d={4 * D + 16} h={10} f={["#1D4A70", "#173F62", "#10314F"]} />
            </g>
            {/* Farthest (highest) step first, so each nearer one stands in front of it */}
            <Step i={3}>
              <Flag />
            </Step>
            <Step i={2}>
              {MANY.map(([x, y]) => <Shop key={`${x},${y}`} x={x} y={mid(2) + y} z={STEPS[2].h} size={0.74} hook="on2" />)}
            </Step>
            <Step i={1}>
              <Shop x={66} y={mid(1)} z={STEPS[1].h} size={1.25} hook="on1" />
            </Step>
            <Step i={0}>
              <Paperwork />
            </Step>
            <Climber />
          </g>
        </svg>
        <IconTiles tiles={TILES} width={FW} height={FH} delay={2.4} />
      </div>
    </AboutHeroIntro>
  )
}
