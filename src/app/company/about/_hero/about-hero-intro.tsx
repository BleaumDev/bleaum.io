"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

const mid = { transformOrigin: "50% 50%" }

// The climb, over and over: they start in the paperwork, hop up one step at a time, each step lights and what stands
// on it jumps, and at the top the flag snaps and a ring goes out.
function climb(q: Parameters<Build>[1]) {
  const climber = q("climber")[0]
  const lands = Array.from(q("land")).reverse() // drawn top step first
  const spots = lands.map((l) => ({ x: +l.dataset.x!, y: +l.dataset.y! }))
  // Pivot set before the loop: when it restarts, GSAP puts each part back the way it was first found
  gsap.set(q("burst"), mid)
  // The markup shows the climb finished, so the first round starts out of sight at the bottom
  gsap.set(climber, { x: spots[0].x, y: spots[0].y, opacity: 0 })

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
  const arrive = (i: number, at: number) => {
    tl.fromTo(lands[i], { opacity: 0 }, { opacity: 0.85, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, at)
    // The top step's flag snaps; everything lower down jumps
    if (i < 3) tl.fromTo(q(`on${i}`), { y: 0 }, { y: -12, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.08, immediateRender: false }, at)
  }

  tl.set(climber, { x: spots[0].x, y: spots[0].y - 60, opacity: 0 }, 0).to(climber, { y: spots[0].y, opacity: 1, duration: 0.5, ease: "bounce.out" }, 0.05)
  arrive(0, 0.4)
  for (let i = 1; i < spots.length; i++) {
    const at = 0.2 + i * 1.05
    tl.to(climber, { x: spots[i].x, duration: 0.55, ease: "none" }, at)
      .to(climber, { y: spots[i].y - 40, duration: 0.33, ease: "power2.out" }, at)
      .to(climber, { y: spots[i].y, duration: 0.22, ease: "power2.in" }, at + 0.33)
    arrive(i, at + 0.55)
  }
  const top = 0.2 + (spots.length - 1) * 1.05 + 0.55
  return tl
    .fromTo(q("flag"), { transformOrigin: "0% 50%", scaleX: 1 }, { scaleX: 1.14, duration: 0.18, yoyo: true, repeat: 3, immediateRender: false }, top)
    .fromTo(q("burst"), { ...mid, scale: 0.5, opacity: 1 }, { scale: 3.4, opacity: 0, duration: 0.85, ease: "power2.out", immediateRender: false }, top)
    .to(climber, { y: "-=18", duration: 0.2, yoyo: true, repeat: 3, ease: "power2.out" }, top + 0.25)
    .to(climber, { opacity: 0, duration: 0.35 }, top + 2.4)
}

// The entrance of the About hero art: the stairs rise one after another, each step gets what belongs on it, the flag
// unfurls and the tiles pop. After that the climb repeats while the flag waves. It animates the data-s hooks in
// about-hero-art.tsx (hero-intro.tsx says when it plays).
const build: Build = (_root, q) => {
  const loop = climb(q)
  const steps = Array.from(q("step")).reverse() // bottom step first

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(q("base"), { y: 60, opacity: 0, duration: 0.6 }, 0)
      .from(steps, { y: 90, opacity: 0, duration: 0.65, ease: "back.out(1.5)", stagger: 0.14 }, 0.15)
      .from(q("on0"), { y: -80, opacity: 0, duration: 0.7, ease: "bounce.out" }, 0.8)
      .from(q("on1"), { y: -80, opacity: 0, duration: 0.7, ease: "bounce.out" }, 1.0)
      .from(q("on2"), { y: -80, opacity: 0, duration: 0.7, ease: "bounce.out", stagger: 0.12 }, 1.2)
      .from(q("on3"), { y: -90, opacity: 0, duration: 0.7, ease: "back.out(1.4)" }, 1.55)
      .from(q("flag"), { transformOrigin: "0% 50%", scaleX: 0, duration: 0.8, ease: "back.out(1.7)" }, 2.0)
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.2)
      .add(loop, 2.7)
      // Always moving: the flag in the wind and the loose sheets in the air
      .to(q("wave"), { transformOrigin: "0% 50%", skewY: 4, scaleX: 0.93, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1 }, 2.8)
      .to(q("sheet"), { y: -11, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.55 } }, 2.7)
  )
}

export const AboutHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
