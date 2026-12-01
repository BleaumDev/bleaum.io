"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

const PITCH = 104 // the gap between records on the belt, as in compliance-hero-art.tsx

// The entrance of the compliance hero art: the gears spin up, the shield drops and is ticked, then the conveyor starts
// and the limit gauge and label arrive. Afterwards the records, gauge and scan line keep going. It animates the data-s
// hooks in compliance-hero-art.tsx (hero-intro.tsx says when it plays).
const build: Build = (root, q) => {
  const mid = { transformOrigin: "50% 50%" }
  // Live loops, for as long as the page is open. One PITCH on, the belt looks the same, so the repeat can't be seen.
  const run = gsap.fromTo(q("stream"), { x: 0 }, { x: PITCH, duration: 2.2, ease: "none", repeat: -1 })
  const limit = gsap
    .timeline({ repeat: -1, yoyo: true, repeatDelay: 1.2 })
    .fromTo(q("needle"), { svgOrigin: "0 0", rotation: -48 }, { rotation: 0, duration: 2, ease: "power2.inOut" }, 0)
    .fromTo(q("dial"), { attr: { "stroke-dasharray": "40 200" } }, { attr: { "stroke-dasharray": "68 200" }, duration: 2, ease: "power2.inOut" }, 0)
  const scan = gsap.fromTo(q("scanline"), { y: -32 }, { y: 34, duration: 1.5, ease: "sine.inOut", repeat: -1, yoyo: true })

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      // The engine behind: the gears grow in
      .from(q("gear"), { ...mid, scale: 0, rotation: -140, opacity: 0, duration: 1, ease: "back.out(1.4)", stagger: 0.15 }, 0.1)
      // The shield drops in, ripples and is ticked
      .from(q("shield"), { y: -190, opacity: 0, duration: 0.9, ease: "back.out(1.5)" }, 0.4)
      .fromTo(q("wave"), { ...mid, scale: 1, opacity: 0.8 }, { scale: 1.35, opacity: 0, duration: 1, ease: "power2.out", stagger: 0.2, immediateRender: false }, 1.1)
      .from(root.querySelectorAll('[data-s="dots"] circle'), { attr: { r: 0 }, duration: 0.5, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.004 }, 1)
      .from(q("check"), { strokeDashoffset: 1, opacity: 0, duration: 0.7, ease: "power2.inOut" }, 1.25)
      // The line goes in under it
      .from(q("belt"), { ...mid, scaleX: 0, opacity: 0, duration: 0.7, ease: "back.out(1.3)" }, 1.3)
      .from(q("store"), { y: -80, opacity: 0, duration: 0.8, ease: "bounce.out" }, 1.6)
      .from(q("agency"), { y: -80, opacity: 0, duration: 0.8, ease: "bounce.out" }, 1.75)
      .from(q("gate"), { y: -60, opacity: 0, duration: 0.7, ease: "back.out(2)" }, 1.85)
      // The limit gauge and the label flip up
      .from(q("gauge"), { ...mid, y: 110, scaleX: 0.1, rotation: 20, opacity: 0, duration: 0.9, ease: "back.out(1.6)" }, 1.9)
      .from(q("label"), { ...mid, y: 110, scaleX: 0.1, rotation: -20, opacity: 0, duration: 0.9, ease: "back.out(1.6)" }, 2.05)
      .from(q("cell"), { ...mid, scale: 0, duration: 0.35, ease: "back.out(3)", stagger: { each: 0.018, from: "random" } }, 2.5)
      // The four tiles pop, tied on
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.3)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 2.45)
      // One light sweep across the shield to finish
      .to(q("shine"), { x: 560, duration: 1.1, ease: "power2.inOut" }, 3)
      .add(run, 2)
      .add(limit, 2.8)
      .add(scan, 2.9)
  )
}

export const ComplianceHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
