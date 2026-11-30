"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "./hero-intro"

// The entrance of the reporting hero art: the spreadsheet cells scatter in, the stores drop, the magnifying glass sweeps
// over and the dashboard inside it builds. Then the bars keep moving, like live data. It animates the data-s hooks in
// reporting-hero-art.tsx (hero-intro.tsx says when it plays).
const build: Build = (root, q) => {
  const mid = { transformOrigin: "50% 50%" }
  const foot = { transformOrigin: "50% 100%" }
  // The live loop, for as long as the page is open: the bars settle at new heights and come back. The peak holds still,
  // so the trend's flag stays on it.
  const live = gsap
    .timeline({ repeat: -1, yoyo: true, repeatDelay: 0.6 })
    .to(Array.from(q("bar")).slice(0, -1), { ...foot, scaleY: (i: number) => [1.18, 0.86, 1.16, 0.9, 1.12][i], duration: 1.4, ease: "sine.inOut", stagger: 0.12 })
  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      // The mark on the floor ripples out from its centre
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      .from(q("shadow"), { ...mid, scale: 0, opacity: 0, duration: 0.8, stagger: 0.4 }, 0.2)
      // The spreadsheet scatters in, and the stores drop
      .from(q("sheet"), { opacity: 0, duration: 0.5 }, 0.1)
      .from(q("cell"), { x: () => gsap.utils.random(-120, 120), y: () => gsap.utils.random(-160, 60), opacity: 0, duration: 0.8, stagger: { each: 0.012, from: "random" } }, 0.2)
      .from(q("store"), { y: -80, opacity: 0, duration: 0.8, ease: "bounce.out", stagger: 0.15 }, 0.7)
      // The glass sweeps over the sheet and settles
      .from(q("lens"), { ...mid, x: -300, y: 190, rotation: -40, scale: 0.3, opacity: 0, duration: 1.1, ease: "back.out(1.3)" }, 0.9)
      .from(q("road"), { opacity: 0, duration: 0.4, stagger: 0.14 }, 1.7)
      // The dashboard builds inside it
      .from(q("kpi"), { y: -18, opacity: 0, duration: 0.45, ease: "back.out(2)", stagger: 0.08 }, 1.75)
      .from(q("bar"), { ...foot, scaleY: 0, duration: 0.7, ease: "back.out(1.8)", stagger: 0.09 }, 1.85)
      .from(q("trend"), { strokeDashoffset: 1, duration: 0.9, ease: "power2.inOut" }, 2.3)
      .from(q("point"), { ...mid, scale: 0, duration: 0.35, ease: "back.out(3)", stagger: 0.14 }, 2.35)
      .from(q("flag"), { opacity: 0, duration: 0.4 }, 3.2)
      // The donut report flips up and fills
      .from(q("donut"), { ...mid, y: 110, scaleX: 0.1, rotation: -22, opacity: 0, duration: 0.9, ease: "back.out(1.6)" }, 1.9)
      .from(q("slice"), { attr: { "stroke-dasharray": "0 100" }, duration: 0.6, stagger: 0.2, ease: "power2.inOut" }, 2.4)
      .from(q("legend"), { x: -20, opacity: 0, duration: 0.4, stagger: 0.12 }, 2.6)
      // The four tiles pop, tied on
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.5)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 2.65)
      // One light sweep across the glass to finish
      .to(q("shine"), { x: (_: number, el: SVGElement) => +el.dataset.w! + 240, duration: 1.2, ease: "power2.inOut" }, 3.2)
      .add(live, 4)
  )
}

export const ReportingHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>

// ── The call-to-action art ──
const mid = { transformOrigin: "50% 50%" }
const foot = { transformOrigin: "50% 100%" }

// The loop: off the spreadsheets, one hop per bar, then the flag goes up and the decision is ticked.
function climb(q: Parameters<Build>[1]) {
  const el = q("climber")[0]
  const spots = el.dataset.spots!.split(" ").map((s) => s.split(",").map(Number))
  const caps = Array.from(q("cap")).reverse() // the bars are drawn back to front
  const hops = Array.from(q("hop"))
  const [flag, ok] = [q("flag"), q("ok")]
  const start = { x: spots[0][0], y: spots[0][1] }

  // How the scene waits for the climber (the markup shows the top reached)
  gsap.set(el, start)
  gsap.set([...caps, ...hops], { opacity: 0 })
  gsap.set(flag, { transformOrigin: "0% 100%", scale: 0 })
  gsap.set(ok, { ...mid, scale: 0 })

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.2 })
  spots.slice(1).forEach(([x, y], i) => {
    const [fx, fy] = spots[i]
    const t = 0.5 + i * 0.62
    tl.fromTo(el, { x: fx }, { x, duration: 0.45, ease: "none", immediateRender: false }, t)
      .fromTo(el, { y: fy }, { keyframes: { y: [fy, Math.min(fy, y) - 34, y] }, duration: 0.45, ease: "none", immediateRender: false }, t)
      .to(hops[i], { opacity: 1, duration: 0.3 }, t)
      .to(caps[i], { opacity: 1, duration: 0.2 }, t + 0.45)
  })
  return (
    tl
      .to(flag, { scale: 1, duration: 0.6, ease: "back.out(2.6)" }, 3.5)
      .fromTo(q("burst"), { ...mid, x: 0, y: 0, scale: 1, opacity: 1 }, { x: (_: number, b: SVGElement) => +b.dataset.dx!, y: (_: number, b: SVGElement) => +b.dataset.dy!, scale: 0, opacity: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, 3.6)
      .to(ok, { scale: 1, duration: 0.5, ease: "back.out(3)" }, 3.85)
      .fromTo(q("press"), { ...mid, scale: 0.4, opacity: 0.9 }, { scale: 1.9, opacity: 0, duration: 0.7, ease: "power2.out", immediateRender: false }, 3.85)
      .fromTo(q("rise"), { ...mid, scale: 1 }, { scale: 1.25, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, 4.1)
      .fromTo(q("spark-line"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", immediateRender: false }, 4.1)
      // Back to the start for the next decision
      .to([el, ...caps, ...hops], { opacity: 0, duration: 0.35 }, 6.4)
      .to([flag, ok], { scale: 0, duration: 0.3 }, 6.4)
      .set(el, start, 6.8)
      .to(el, { opacity: 1, duration: 0.3 }, 6.85)
  )
}

const buildCta: Build = (root, q) => {
  const bob = gsap.to(q("bob"), { y: -6, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.25, yoyo: true, repeat: -1 } })
  const loop = climb(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      .from(q("shadow"), { ...mid, scale: 0, opacity: 0, duration: 0.8 }, 0.1)
      .from(q("slab"), { y: 110, opacity: 0, duration: 0.8, ease: "back.out(1.3)" }, 0.1)
      .from(Array.from(q("bar")).reverse(), { ...foot, scaleY: 0, opacity: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.1 }, 0.55)
      .from(q("pile"), { y: -70, opacity: 0, duration: 0.7, ease: "bounce.out" }, 0.8)
      .from(q("scrap"), { ...mid, y: 60, scale: 0, opacity: 0, duration: 0.6, stagger: 0.12 }, 1.2)
      .from(q("climber-in"), { y: -50, opacity: 0, duration: 0.6, ease: "bounce.out" }, 1.3)
      .from(q("decide"), { ...mid, x: -110, scale: 0.4, rotation: -20, opacity: 0, duration: 0.8, ease: "back.out(1.6)" }, 1)
      .from(q("growth"), { ...mid, x: 110, scale: 0.4, rotation: 20, opacity: 0, duration: 0.8, ease: "back.out(1.6)" }, 1.15)
      .from(q("tie"), { opacity: 0, duration: 0.35 }, 1.7)
      .add(bob, 1.8)
      .add(loop, 1.9)
  )
}

export const ReportingCtaIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={buildCta}>{children}</HeroIntro>
