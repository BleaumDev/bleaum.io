"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

const SPEED = 1 // raise to play the entrance faster (the CSS and SMIL delays in marketing-hero-art.tsx assume 1)

// The entrance of the marketing hero art: the megaphone swoops in and shouts, the audience pops up, the trails reach the
// chosen ones and the loyalty card lands, then starts stamping. It animates the data-s hooks in marketing-hero-art.tsx (hero-intro.tsx says
// when it plays). The messages then start on their own delays.
const build: Build = (root, q) => {
  const mid = { transformOrigin: "50% 50%" }
  // The card's loop, for as long as the page is open: stamps punch in one by one, hold, then all clear together
  const stamps = gsap
    .timeline({ repeat: -1, repeatDelay: 0.3 })
    .fromTo(q("stamp"), { ...mid, scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.5)", stagger: 0.55 })
    .to(q("stamp"), { opacity: 0, duration: 0.35 }, "+=2.2")
  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      // The mark on the floor ripples out from its centre
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      .from(q("shadow"), { ...mid, scale: 0, opacity: 0, duration: 0.8, stagger: 0.5 }, 0.2)
      // The megaphone swoops in, winds up and shouts
      .from(q("horn"), { ...mid, x: -260, y: 170, rotation: -50, scale: 0.25, opacity: 0, duration: 0.95, ease: "back.out(1.35)" }, 0.15)
      .to(q("horn"), { x: -22, y: 7, scale: 0.93, duration: 0.2, ease: "power2.in" }, 1.1)
      .to(q("horn"), { x: 0, y: 0, scale: 1, duration: 0.85, ease: "elastic.out(1.15, .35)" }, 1.3)
      .fromTo(q("blast"), { ...mid, scale: 0.4, opacity: 0.95 }, { scale: 2.2, x: 120, opacity: 0, duration: 1, ease: "power2.out", stagger: 0.14, immediateRender: false }, 1.3)
      .fromTo(q("spark"), { ...mid, x: 0, y: 0, scale: 1, opacity: 1 }, { x: (_: number, el: SVGElement) => +el.dataset.dx!, y: (_: number, el: SVGElement) => +el.dataset.dy!, scale: 0, opacity: 0, duration: 1.05, ease: "power2.out", stagger: 0.015, immediateRender: false }, 1.3)
      .from(q("arc"), { x: -46, opacity: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.1 }, 1.34)
      // The audience pops up and the trails reach out to the chosen ones, who light up
      .from(q("person"), { y: -70, opacity: 0, duration: 0.7, ease: "bounce.out", stagger: { each: 0.07, from: "random" } }, 1.5)
      .from(q("trace"), { strokeDashoffset: 1, duration: 0.7, stagger: 0.14, ease: "power2.inOut" }, 1.9)
      .from(q("lit"), { ...mid, scale: 0, opacity: 0, duration: 0.5, ease: "back.out(2.5)", stagger: 0.07 }, 2.45)
      // The loyalty card flips up
      .from(q("loyalty"), { ...mid, y: 110, scaleX: 0.1, rotation: -22, opacity: 0, duration: 0.9, ease: "back.out(1.6)" }, 1.9)
      .from(q("card-ui"), { x: -24, opacity: 0, duration: 0.45, stagger: 0.12 }, 2.4)
      .from(q("slot"), { ...mid, scale: 0, duration: 0.4, ease: "back.out(2.5)", stagger: 0.07 }, 2.4)
      // The four tiles pop, tied on
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.5)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 2.65)
      // One light sweep across the megaphone and the card to finish
      .to(q("shine"), { x: (_: number, el: SVGElement) => +el.dataset.w! + 160, duration: 1.1, ease: "power2.inOut", stagger: 0.3 }, 3.2)
      .add(stamps, 2.9)
      .timeScale(SPEED)
  )
}

export const MarketingHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
