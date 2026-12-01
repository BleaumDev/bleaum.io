"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

const mid = { transformOrigin: "50% 50%" }
const left = { transformOrigin: "0% 50%" }

// The procedure, over and over: the pencil ticks each step, the bar fills, the sheet is sealed, the shops answer,
// and it starts clean again.
function procedure(q: Parameters<Build>[1]) {
  const ticks = Array.from(q("tick"))
  const [pencil, progress, seal, ring] = ["pencil", "progress", "seal", "stamp-ring"].map((n) => q(n)[0])
  // The markup shows the sheet finished, so the round starts by clearing it
  gsap.set(ticks, { strokeDashoffset: 1, opacity: 0 })
  gsap.set(progress, { ...left, scaleX: 0 })
  gsap.set(seal, { ...mid, scale: 0 })

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
  ticks.forEach((tick, i) => {
    const at = i * 0.75
    tl.to(pencil, { x: +tick.dataset.x!, y: +tick.dataset.y!, duration: 0.4, ease: "power2.inOut" }, at)
      .set(tick, { opacity: 1 }, at + 0.4)
      .to(tick, { strokeDashoffset: 0, duration: 0.3, ease: "none" }, at + 0.4)
      // The point follows the stroke it is drawing
      .to(pencil, { x: "+=14", y: "-=9", duration: 0.3, ease: "power1.out" }, at + 0.4)
      .to(progress, { scaleX: (i + 1) / ticks.length, duration: 0.35 }, at + 0.45)
  })
  const done = ticks.length * 0.75
  return tl
    .to(pencil, { x: 0, y: 0, duration: 0.6, ease: "power2.inOut" }, done)
    .fromTo(seal, { ...mid, scale: 2.4, rotation: -40, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.45, ease: "back.out(1.8)", immediateRender: false }, done + 0.25)
    .fromTo(ring, { ...mid, scale: 0.8, opacity: 1 }, { scale: 2, opacity: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, done + 0.55)
    .fromTo(q("many"), { y: 0 }, { y: -14, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.14, immediateRender: false }, done + 0.8)
    .to(ticks, { opacity: 0, duration: 0.35 }, done + 2.4)
    .set(ticks, { strokeDashoffset: 1 }, done + 2.75)
    .to(progress, { scaleX: 0, duration: 0.45 }, done + 2.4)
    .to(seal, { scale: 0, duration: 0.35, ease: "power2.in" }, done + 2.4)
}

// The entrance of the SOPs hero art: the clipboard lands, its clip snaps shut and the steps slide in, then the first
// shop and the rest arrive. After that the pencil keeps working through the list. It animates the data-s hooks in
// sops-hero-art.tsx (hero-intro.tsx says when it plays).
const build: Build = (root, q) => {
  const loop = procedure(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      .from(q("board"), { ...mid, y: 190, rotation: -14, scale: 0.7, opacity: 0, duration: 1, ease: "back.out(1.3)" }, 0.15)
      .from(q("clip"), { y: -90, opacity: 0, duration: 0.7, ease: "bounce.out" }, 0.9)
      .from(q("row"), { x: -44, opacity: 0, duration: 0.45, stagger: 0.09 }, 1.15)
      .from(q("first"), { y: -80, opacity: 0, duration: 0.8, ease: "bounce.out" }, 1.4)
      .from(q("road"), { opacity: 0, duration: 0.5 }, 1.8)
      .from(q("many"), { y: -80, opacity: 0, duration: 0.8, ease: "bounce.out", stagger: 0.16 }, 1.95)
      .from(q("pencil"), { x: 150, y: -170, opacity: 0, duration: 0.8, ease: "back.out(1.4)" }, 1.8)
      // The four tiles pop, tied on
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.3)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 2.45)
      .add(loop, 2.9)
  )
}

export const SopsHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
