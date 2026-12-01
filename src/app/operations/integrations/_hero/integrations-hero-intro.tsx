"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

const mid = { transformOrigin: "50% 50%" }

// Total sync, over and over: the centre sends out, and the pieces answer in turn, the near ones first.
function sync(q: Parameters<Build>[1]) {
  const tl = gsap
    .timeline({ repeat: -1, repeatDelay: 1.4 })
    .fromTo(q("mark"), { opacity: 1 }, { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, 0)
    .fromTo(q("ping"), { ...mid, scale: 1, opacity: 0.95 }, { scale: 2.9, opacity: 0, duration: 1.3, ease: "power2.out", stagger: 0.25, immediateRender: false }, 0.1)
  for (const [ring, at] of [["1", 0.35], ["2", 0.75]] as const) {
    const lit = (name: string) => Array.from(q(name)).filter((el) => el.dataset.ring === ring)
    tl.fromTo(lit("seam"), { opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.15, immediateRender: false }, at)
      .fromTo(lit("face"), { scale: 1 }, { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, at)
  }
  return tl
}

// The entrance of the integrations hero art: the Bleaum piece lands, the others slide in and lock round it, then the
// partners connect and the sync starts. It animates the data-s hooks in integrations-hero-art.tsx (hero-intro.tsx says
// when it plays).
const build: Build = (root, q) => {
  const syncing = sync(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(q("ring"), { ...mid, scale: 0.2, rotation: -150, opacity: 0, duration: 1.3 }, 0.1)
      // The centre first, then the pieces come home to it
      .from(q("hub"), { y: -190, opacity: 0, duration: 0.8, ease: "bounce.out" }, 0.2)
      .from(q("mark"), { opacity: 0, duration: 0.5 }, 0.7)
      .from(q("piece"), { x: (_: number, el: SVGElement) => +el.dataset.dx!, y: (_: number, el: SVGElement) => +el.dataset.dy!, opacity: 0, duration: 0.85, ease: "back.out(1.5)", stagger: 0.09 }, 0.75)
      .from(q("face"), { ...mid, scale: 0, opacity: 0, duration: 0.5, ease: "back.out(2.4)", stagger: 0.07 }, 1.85)
      // The partners connect
      .from(q("road"), { opacity: 0, duration: 0.4, stagger: 0.14 }, 2.3)
      .from(q("plinth"), { y: -70, opacity: 0, duration: 0.7, ease: "bounce.out", stagger: 0.12 }, 2.35)
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.7)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 2.85)
      .add(syncing, 3)
  )
}

export const IntegrationsHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
