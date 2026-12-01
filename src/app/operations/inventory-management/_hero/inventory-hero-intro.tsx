"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

const mid = { transformOrigin: "50% 50%" }

// The count, over and over: the frame visits each place, ticks what it finds, and raises the alert at the empty slot.
function count(q: Parameters<Build>[1]) {
  const [frames, lines, ticks] = ["frame", "scanline", "tick"].map((n) => Array.from(q(n)))
  gsap.set(ticks, { ...mid, scale: 0 }) // the markup shows the count finished

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
  frames.forEach((frame, i) => {
    const at = i * 0.55
    tl.fromTo(frame, { ...mid, opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.18, immediateRender: false }, at)
      .fromTo(lines[i], { y: 0 }, { y: +frame.dataset.h!, duration: 0.34, ease: "sine.inOut", immediateRender: false }, at + 0.08)
    if (ticks[i]) tl.to(ticks[i], { scale: 1, duration: 0.4, ease: "back.out(3)" }, at + 0.34).to(frame, { opacity: 0, duration: 0.15 }, at + 0.45)
  })
  // The last frame has nothing to tick: it holds on the gap while the alert is raised
  const gap = (frames.length - 1) * 0.55
  return tl
    .fromTo(q("alert"), { ...mid, scale: 0.7 }, { scale: 1.25, duration: 0.22, yoyo: true, repeat: 3, immediateRender: false }, gap + 0.45)
    .fromTo(q("variance-card"), { y: 0 }, { y: -9, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, gap + 0.6)
    .fromTo(q("short"), { opacity: 1 }, { opacity: 0.15, duration: 0.25, yoyo: true, repeat: 5, immediateRender: false }, gap + 0.6)
    .to(frames[frames.length - 1], { opacity: 0, duration: 0.2 }, gap + 2.2)
    .to(ticks, { scale: 0, duration: 0.3, stagger: 0.03 }, gap + 2.6)
}

// The forklift's round: lift the pallet, run it forward along its aisle, set it down, then bring it back.
function haul(q: Parameters<Build>[1]) {
  const [drive, lift] = [q("drive"), q("lift")]
  const ahead = { x: 34.6, y: 20 } // 40 units along the iso x axis
  return gsap
    .timeline({ repeat: -1, repeatDelay: 0.8, defaults: { ease: "power2.inOut" } })
    .to(lift, { y: -30, duration: 0.9 }, 0.6)
    .to(drive, { ...ahead, duration: 1.4 }, 1.6)
    .to(lift, { y: 0, duration: 0.9 }, 3.2)
    .to(lift, { y: -30, duration: 0.9 }, 4.8)
    .to(drive, { x: 0, y: 0, duration: 1.4 }, 5.8)
    .to(lift, { y: 0, duration: 0.9 }, 7.4)
}

// The entrance of the inventory hero art: the rack goes up shelf by shelf, the cartons drop in, the forklift drives on
// and the cards arrive. Then the count runs. It animates the data-s hooks in inventory-hero-art.tsx (hero-intro.tsx says
// when it plays).
const build: Build = (root, q) => {
  // Stock selling and arriving, for as long as the page is open
  const levels = gsap.to(q("level"), { scaleX: (i: number) => [0.72, 1.3, 0.6][i], transformOrigin: "0% 50%", duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, repeatDelay: 0.5, stagger: 0.2 })
  const checking = count(q)
  const hauling = haul(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      // The rack goes up: posts, then shelves
      .from(q("post"), { transformOrigin: "50% 100%", scaleY: 0, opacity: 0, duration: 0.7, ease: "back.out(1.2)", stagger: 0.06 }, 0.15)
      .from(q("deck"), { y: -46, opacity: 0, duration: 0.55, ease: "back.out(1.6)", stagger: 0.09 }, 0.55)
      // It fills: the cartons drop in
      .from(q("carton"), { y: -110, opacity: 0, duration: 0.7, ease: "bounce.out", stagger: { each: 0.07, from: "random" } }, 1)
      .from(q("gap"), { opacity: 0, duration: 0.4 }, 2)
      .from(q("alert"), { ...mid, scale: 0, duration: 0.55, ease: "back.out(3)" }, 2.2)
      // The forklift backs onto the floor from up its aisle
      .from(q("forklift"), { x: -190, y: -110, opacity: 0, duration: 1.2, ease: "power3.out" }, 1.3)
      .from(q("stock-card"), { ...mid, y: 110, scaleX: 0.1, rotation: 20, opacity: 0, duration: 0.9, ease: "back.out(1.6)" }, 1.9)
      .from(q("variance-card"), { ...mid, y: 110, scaleX: 0.1, rotation: -20, opacity: 0, duration: 0.9, ease: "back.out(1.6)" }, 2.1)
      // The four tiles pop, tied on
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.4)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.1 }, 2.55)
      .add(levels, 2.8)
      .add(checking, 3.2)
      .add(hauling, 3)
  )
}

export const InventoryHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
