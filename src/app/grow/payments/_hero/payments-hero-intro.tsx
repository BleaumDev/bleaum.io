"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

gsap.registerPlugin(MotionPathPlugin)

const SPEED = 1 // raise to play everything faster (the icon delays in payments-hero-art.tsx assume 1)

const mid = { transformOrigin: "50% 50%" }

// One payment, over and over: tap, approve, print, send, reset. One timeline, so the steps can't drift apart.
function payment(q: Parameters<Build>[1]) {
  const [card, press, idle, ok, receipt, paid, sats] = ["tapcard", "press", "idle", "ok", "receipt", "paid", "sat"].map(q)
  const coins = Array.from(q("coin"))
  // How the scene waits for a tap (the markup shows the finished, approved state)
  gsap.set(idle, { opacity: 1 })
  gsap.set(ok, { ...mid, opacity: 0, scale: 0.3 })
  gsap.set(receipt, { y: 152 })
  gsap.set(paid, { ...mid, scale: 0 })

  const tl = gsap
    .timeline({ repeat: -1, repeatDelay: 0.25 })
    .to(card, { ...mid, x: -88, y: 40, rotation: -17, duration: 0.7, ease: "power3.inOut" }, 0.2)
    .to(press, { ...mid, scale: 0.975, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out" }, 0.88)
    .fromTo(q("ping"), { ...mid, scale: 0.35, opacity: 0.95 }, { scale: 2.3, opacity: 0, duration: 0.85, ease: "power2.out", stagger: 0.13, immediateRender: false }, 0.9)
    .to(idle, { opacity: 0, duration: 0.18 }, 1.12)
    .to(ok, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(2.6)" }, 1.18)
    .fromTo(q("burst"), { ...mid, x: 0, y: 0, scale: 1, opacity: 1 }, { x: (_: number, el: SVGElement) => +el.dataset.dx!, y: (_: number, el: SVGElement) => +el.dataset.dy!, scale: 0, opacity: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, 1.22)
    .to(card, { x: 0, y: 0, rotation: 0, duration: 0.8, ease: "power3.inOut" }, 1.4)
    .to(receipt, { y: 0, duration: 1.1, ease: "steps(14)" }, 1.55)

  // The payment leaves for the bank, the checkout and the wallet; each one hops as it arrives
  coins.forEach((coin, i) => {
    const at = 1.75 + i * 0.12
    tl.fromTo(coin, { motionPath: { path: coin.dataset.path!, end: 0 } }, { motionPath: { path: coin.dataset.path! }, duration: 0.9, ease: "power1.inOut", immediateRender: false }, at)
      .to(coin, { opacity: 1, duration: 0.15 }, at)
      .to(coin, { opacity: 0, duration: 0.2 }, at + 0.75)
      .to(sats[i === 0 ? 1 : i === 1 ? 0 : 2], { y: -9, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, at + 0.8)
      .to(paid[i], { scale: 1, duration: 0.45, ease: "back.out(3)" }, at + 0.85)
  })

  // Tear off the receipt and wait for the next tap
  return tl
    .to(receipt, { y: -34, opacity: 0, duration: 0.45, ease: "power2.in" }, 4.4)
    .to(ok, { opacity: 0, scale: 0.3, duration: 0.35, ease: "power2.in" }, 4.5)
    .to(paid, { scale: 0, duration: 0.3, stagger: 0.06 }, 4.5)
    .to(idle, { opacity: 1, duration: 0.3 }, 4.8)
    .set(receipt, { y: 152, opacity: 1 }, 5.1)
}

// The entrance of the payments hero art: the terminal swings up and powers on, then the rest connects to it and the
// payment loop begins. It animates the data-s hooks in payments-hero-art.tsx (hero-intro.tsx says when it plays).
const build: Build = (root, q) => {
  // The QR scan line sweeps for as long as the page is open
  const scan = gsap.fromTo(q("scanline"), { y: -32 }, { y: 36, duration: 1.4, ease: "sine.inOut", repeat: -1, yoyo: true })
  const loop = payment(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      // The mark on the floor ripples out from its centre
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      .from(q("shadow"), { ...mid, scale: 0, opacity: 0, duration: 0.8, stagger: 0.3 }, 0.15)
      // The terminal swings up into place and lands
      .from(q("terminal"), { ...mid, y: 300, rotation: 38, scale: 0.55, opacity: 0, duration: 1.1, ease: "back.out(1.3)" }, 0.15)
      .fromTo(q("wave"), { ...mid, scale: 0.4, opacity: 0.9 }, { scale: 2.3, opacity: 0, duration: 1, ease: "power2.out", stagger: 0.18, immediateRender: false }, 0.9)
      // It powers on: the screen opens, then the keys pop in one by one
      .from(q("screen"), { ...mid, scaleY: 0.02, scaleX: 0.7, opacity: 0, duration: 0.55, ease: "expo.out" }, 1.05)
      .from(q("key"), { ...mid, scale: 0, opacity: 0, duration: 0.4, ease: "back.out(3)", stagger: 0.035 }, 1.2)
      .from(q("chip"), { y: 110, opacity: 0, duration: 0.7, ease: "back.out(1.6)" }, 1.55)
      .from(q("tapcard-in"), { ...mid, x: 190, y: -180, rotation: 120, scale: 0.4, opacity: 0, duration: 0.95, ease: "back.out(1.4)" }, 1.65)
      // It connects: the trails reach out and the bank, the checkout and the wallet arrive
      .from(q("trace"), { strokeDashoffset: 1, duration: 0.65, stagger: 0.12, ease: "power2.inOut" }, 1.95)
      .from(q("bank"), { y: -70, opacity: 0, duration: 0.65, ease: "bounce.out", stagger: 0.07 }, 2.15)
      .from(q("web"), { ...mid, x: -90, scale: 0.4, rotation: -25, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, 2.3)
      .from(q("phone"), { ...mid, x: 90, y: 60, scale: 0.4, rotation: 30, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, 2.45)
      .from(q("cell"), { ...mid, scale: 0, duration: 0.35, ease: "back.out(3)", stagger: { each: 0.018, from: "random" } }, 2.75)
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.14 }, 2.7)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.14 }, 2.85)
      // A light sweep across the terminal, then the first payment
      .to(q("shine"), { x: (_: number, el: SVGElement) => +el.dataset.w! + 320, duration: 1.1, ease: "power2.inOut" }, 3.05)
      .add(scan, 3)
      .add(loop, 3.4)
      .timeScale(SPEED)
  )
}

export const PaymentsHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
