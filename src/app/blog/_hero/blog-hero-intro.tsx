"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { leaf, printed } from "./blog-hero-leaf"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

gsap.registerPlugin(MotionPathPlugin)

const mid = { transformOrigin: "50% 50%" }

// Turning pages, over and over: first spread to the second, then back round to the first.
function reading(q: Parameters<Build>[1]) {
  const [underLeft, underRight, front, back] = ["under-left", "under-right", "flip-front", "flip-back"].map((n) => Array.from(q(n)))
  const [flipper, sheet, frontSide, backSide] = ["flipper", "leaf", "front", "back"].map((n) => q(n)[0])

  const draw = (turn: number) => {
    const over = turn > 0.5
    sheet.setAttribute("d", leaf(turn))
    sheet.setAttribute("fill", over ? "#F4F7FA" : "#FFFFFF")
    frontSide.setAttribute("transform", printed(turn, 1))
    backSide.setAttribute("transform", printed(turn, -1))
    frontSide.style.display = over ? "none" : ""
    backSide.style.display = over ? "" : "none"
  }

  const tl = gsap.timeline({ repeat: -1 })
  ;[0, 1].forEach((from) => {
    const to = 1 - from
    const at = 2.4 + from * 3.8
    const page = { turn: 0 }
    tl.call(draw, [0], at)
      .set([front[from], back[to], underRight[to], flipper], { opacity: 1 }, at)
      .set([front[to], back[from], underRight[from]], { opacity: 0 }, at)
      .fromTo(page, { turn: 0 }, { turn: 1, duration: 1.4, ease: "power2.inOut", immediateRender: false, onUpdate: () => draw(page.turn) }, at)
      .set(underLeft[to], { opacity: 1 }, at + 1.4)
      .set([underLeft[from], flipper], { opacity: 0 }, at + 1.4)
  })
  return tl.set({}, {}, 7.6)
}

// The paper plane leaves the magazine along its trail, again and again.
function sending(q: Parameters<Build>[1]) {
  const [plane, trail] = [q("plane")[0], q("trail")[0]]
  const route = { path: trail as unknown as SVGPathElement, align: trail as unknown as SVGPathElement, alignOrigin: [0.5, 0.5], autoRotate: true }
  return gsap
    .timeline({ repeat: -1, repeatDelay: 1 })
    .fromTo(trail, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0)
    .fromTo(plane, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.5, immediateRender: false }, 0)
    .fromTo(plane, { motionPath: { ...route, end: 0 } }, { motionPath: route, duration: 2.2, ease: "power1.inOut", immediateRender: false }, 0)
    .to(plane, { y: "-=8", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 2.2)
    .to([plane, trail], { opacity: 0, duration: 0.5 }, 4.6)
}

// The entrance of the blog hero art: the magazine rises and falls open, its print runs in, then the news takes off and
// the pages start turning. It animates the data-s hooks in blog-hero-art.tsx (hero-intro.tsx says when it plays).
const build: Build = (root, q) => {
  const pages = reading(q)
  const news = sending(q)
  const van = gsap.to(q("van"), { x: 8, duration: 1.3, ease: "sine.inOut", yoyo: true, repeat: -1 })
  gsap.set(q("plane"), { opacity: 0 })

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      // It rises closed, then falls open from the spine
      .from(q("book"), { y: 130, opacity: 0, duration: 0.8, ease: "back.out(1.4)" }, 0.15)
      .from(q("half-left"), { transformOrigin: "100% 50%", scaleX: 0.03, skewY: 24, duration: 0.9, ease: "back.out(1.2)" }, 0.6)
      .from(q("half-right"), { transformOrigin: "0% 50%", scaleX: 0.03, skewY: -24, duration: 0.9, ease: "back.out(1.2)" }, 0.6)
      .from(q("line"), { transformOrigin: "0% 50%", scaleX: 0, duration: 0.45, stagger: 0.025 }, 1.35)
      .from(q("ribbon"), { transformOrigin: "50% 0%", scaleY: 0, duration: 0.6, ease: "back.out(2.4)" }, 1.5)
      // The four tiles pop, tied on
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.12 }, 2.2)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 2.35)
      .add(van, 2)
      .add(news, 2)
      .add(pages, 2)
  )
}

export const BlogHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
