"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

const mid = { transformOrigin: "50% 50%" }

// Answering, over and over: the phone rings, the call reaches the headset, the headset answers and the phone is
// ticked off. Then the same for an email, and both clear for the next round.
function answering(q: Parameters<Build>[1]) {
  const [packets, ticks, flashes] = ["packet", "tick", "flash"].map((n) => q(n)) // call first, then email
  // Pivots set before the loop: when it restarts, GSAP puts each part back the way it was first found
  gsap.set([q("beat"), q("pulse"), q("shake"), q("ring")], mid)
  // The markup shows both answered, so the round starts by clearing that
  gsap.set(ticks, { ...mid, scale: 0 })
  gsap.set([q("voice"), q("ring")], { opacity: 0 })
  gsap.set(q("letter"), { y: 26 })

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
  const answer = (i: number, at: number) => {
    const packet = packets[i]
    const hit = at + 0.7
    tl.set(packet, { opacity: 1 }, at)
      .fromTo(packet, { x: 0 }, { x: +packet.dataset.x!, duration: 0.7, ease: "power1.in", immediateRender: false }, at)
      .fromTo(packet, { y: 0 }, { y: +packet.dataset.y!, duration: 0.7, ease: "power2.out", immediateRender: false }, at)
      .set(packet, { opacity: 0 }, hit)
      .fromTo(flashes[i], { opacity: 0 }, { opacity: 0.7, duration: 0.18, yoyo: true, repeat: 1, immediateRender: false }, hit)
      .fromTo(q("beat"), { ...mid, scale: 1 }, { scale: 1.13, duration: 0.18, yoyo: true, repeat: 1, immediateRender: false }, hit)
      .fromTo(q("pulse"), { ...mid, scale: 1, opacity: 1 }, { scale: 1.8, opacity: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, hit)
      // The headset speaks back
      .fromTo(q("voice"), { x: -10, opacity: 0 }, { x: 0, opacity: (n: number) => 1 - n * 0.28, duration: 0.25, stagger: 0.12, immediateRender: false }, hit + 0.2)
      .to(q("voice"), { opacity: 0, duration: 0.25, stagger: 0.08 }, hit + 1.1)
      .fromTo(ticks[i], { ...mid, scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(2.6)", immediateRender: false }, hit + 0.8)
  }

  // The call
  tl.fromTo(q("shake"), { ...mid, rotation: -5 }, { rotation: 5, duration: 0.08, yoyo: true, repeat: 9, ease: "sine.inOut", immediateRender: false }, 0.2)
    .set(q("shake"), { rotation: 0 }, 1.05)
    .fromTo(q("ring"), { ...mid, scale: 0.7, opacity: 0 }, { scale: 1.1, opacity: 1, duration: 0.22, yoyo: true, repeat: 3, stagger: 0.04, immediateRender: false }, 0.2)
  answer(0, 0.8)
  // The email
  tl.to(q("letter"), { y: 0, duration: 0.5, ease: "back.out(2)" }, 3.2)
  answer(1, 3.6)
  return tl.to(ticks, { scale: 0, duration: 0.3, ease: "power2.in" }, 6.6).to(q("letter"), { y: 26, duration: 0.35 }, 6.6)
}

// The entrance of the Support hero art: the headband drops, the ear cups snap on, the mic swings out, then the phone
// and the envelope arrive. After that the headset keeps answering. It animates the data-s hooks in
// support-hero-art.tsx (hero-intro.tsx says when it plays).
const build: Build = (_root, q) => {
  const loop = answering(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(q("band"), { y: -110, opacity: 0, duration: 0.8, ease: "bounce.out" }, 0)
      .from(q("cupL"), { x: -140, opacity: 0, duration: 0.7, ease: "back.out(1.5)" }, 0.45)
      .from(q("cupR"), { x: 140, opacity: 0, duration: 0.7, ease: "back.out(1.5)" }, 0.45)
      .from(q("boom"), { transformOrigin: "0% 0%", scale: 0, rotation: -40, opacity: 0, duration: 0.7, ease: "back.out(1.5)" }, 0.95)
      .from(q("badge"), { ...mid, scale: 0, rotation: -120, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, 1.05)
      .from(q("phone"), { x: -90, y: 160, rotation: -30, opacity: 0, duration: 0.8, ease: "back.out(1.3)" }, 1.3)
      .from(q("mail"), { x: 170, y: -70, rotation: 35, opacity: 0, duration: 0.85, ease: "back.out(1.2)" }, 1.45)
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 1.8)
      .add(loop, 2.4)
      // The ring round the mark never stops turning
      .to(q("orbit"), { ...mid, rotation: 360, duration: 24, ease: "none", repeat: -1 }, 1.8)
  )
}

export const SupportHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
