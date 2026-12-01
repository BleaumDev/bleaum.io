"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

gsap.registerPlugin(MotionPathPlugin)

const mid = { transformOrigin: "50% 50%" }

// A referral, over and over: the invitation goes out, the friend's shop rings its first sale, the reward flies back,
// the coin flips and the savings grow.
function referral(root: HTMLElement, q: Parameters<Build>[1]) {
  const road = (name: string) => {
    const path = root.querySelector<SVGPathElement>(`[data-road="${name}"]`)!
    return { path, align: path, alignOrigin: [0.5, 0.5] }
  }
  const [out, back] = [road("out"), road("back")]
  const [envelope, receipt, sold, spin, latest] = ["envelope", "receipt", "sold", "spin", "latest"].map((n) => q(n)[0])
  const rewards = Array.from(q("reward"))
  gsap.set([envelope, receipt], { opacity: 0 }) // the markup shows them mid-journey

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
  tl.set(latest, { opacity: 0, y: -70 }, 0)
    .fromTo(envelope, { motionPath: { ...out, end: 0 }, opacity: 0, scale: 0.4 }, { motionPath: out, opacity: 1, scale: 1, duration: 1.5, ease: "power1.inOut", immediateRender: false }, 0)
    .to(envelope, { opacity: 0, scale: 0.3, duration: 0.25 }, 1.5)
    // The first sale
    .fromTo(q("friend"), { ...mid, scale: 1 }, { scale: 1.12, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 1.55)
    .fromTo(receipt, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "back.out(2)", immediateRender: false }, 1.65)
    .fromTo(sold, { ...mid, scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(3)", immediateRender: false }, 2.05)
  // The reward comes back, a coin at a time
  rewards.forEach((coin, i) => {
    const at = 2.45 + i * 0.2
    tl.fromTo(coin, { motionPath: { ...back, end: 0 } }, { motionPath: back, duration: 0.9, ease: "power1.in", immediateRender: false }, at)
      .fromTo(coin, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, at)
      .to(coin, { opacity: 0, duration: 0.15 }, at + 0.8)
  })
  return tl
    .fromTo(spin, { ...mid, scaleX: 1 }, { scaleX: 0.08, duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, 3.4)
    .to(latest, { opacity: 1, y: 0, duration: 0.7, ease: "bounce.out" }, 3.9)
    .fromTo(q("spark"), { ...mid, scale: 1 }, { scale: 1.9, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.08, immediateRender: false }, 3.9)
    .to(receipt, { y: -20, opacity: 0, duration: 0.4 }, 4.9)
    .to({}, { duration: 0.5 }, 5.3)
}

// The entrance of the refer hero art: the coin rolls in and is stamped, the savings stack up, you and your friend's shop
// arrive and the roads join them. Then referrals keep going round. It animates the data-s hooks in refer-hero-art.tsx
// (hero-intro.tsx says when it plays).
const build: Build = (root, q) => {
  const loop = referral(root, q)
  const wave = gsap.fromTo(q("arm"), { transformOrigin: "0% 100%", rotation: -14 }, { rotation: 16, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 })
  const twinkle = gsap.to(q("spark"), { ...mid, rotation: 90, opacity: 0.35, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.35, yoyo: true, repeat: -1 } })

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      // The coin rolls in, and the "$" is cut into it
      .from(q("coin"), { ...mid, x: -420, rotation: -300, opacity: 0, duration: 1.2, ease: "back.out(1.1)" }, 0.15)
      .from(q("dollar"), { strokeDashoffset: 1, opacity: 0, duration: 0.8, ease: "power2.inOut" }, 1.1)
      .from(q("saved"), { y: -90, opacity: 0, duration: 0.6, ease: "bounce.out", stagger: 0.07 }, 1.2)
      .from(q("spark"), { ...mid, scale: 0, duration: 0.5, ease: "back.out(3)", stagger: 0.1 }, 1.6)
      .from(q("you"), { y: -80, opacity: 0, duration: 0.8, ease: "bounce.out" }, 1.6)
      .from(q("friend"), { y: -80, opacity: 0, duration: 0.8, ease: "bounce.out" }, 1.75)
      .from(q("road"), { opacity: 0, duration: 0.4, stagger: 0.2 }, 2.1)
      // The four tiles pop, tied on
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.3)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 2.45)
      // One light sweep across the coin to finish
      .to(q("shine"), { x: 520, duration: 1.1, ease: "power2.inOut" }, 2.7)
      .add(wave, 2.2)
      .add(twinkle, 2.4)
      .add(loop, 3)
  )
}

export const ReferHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
