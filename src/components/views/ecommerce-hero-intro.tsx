"use client"

import { useEffect, useRef, type ReactNode } from "react"
import gsap from "gsap"

const SPEED = 1 // raise to play the entrance faster (the icon delays in ecommerce-hero-art.tsx assume 1)

// The entrance of the ecommerce hero art: the scene builds itself once when the page loads (or, where it starts below
// the fold, when it scrolls into view). It animates the data-s hooks in ecommerce-hero-art.tsx; the loops there keep
// running afterwards. With reduced motion or no script the art simply shows finished.
export function EcommerceHeroIntro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current!
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = (name: string) => root.querySelectorAll<SVGElement>(`[data-s="${name}"]`)
      const mid = { transformOrigin: "50% 50%" }
      const pop = { ...mid, scale: 0, duration: 0.5, ease: "back.out(2.2)" }
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        // The mark on the floor ripples out from its centre
        .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
        .from(q("shadow"), { ...mid, scale: 0, opacity: 0, duration: 0.8 }, 0.1)
        // The web store springs up and its awning drops on, stripe by stripe
        .from(q("stand"), { y: 40, opacity: 0, duration: 0.5 }, 0.15)
        .from(q("web"), { y: 110, opacity: 0, duration: 0.9, ease: "back.out(1.4)" }, 0.3)
        .from(q("board"), { y: -40, opacity: 0, duration: 0.4 }, 0.8)
        .from(q("stripe"), { y: -70, opacity: 0, duration: 0.55, ease: "back.out(2.4)", stagger: 0.045 }, 0.85)
        .from(q("ui"), { x: -30, opacity: 0, duration: 0.5, stagger: 0.08 }, 1)
        .from(q("banner"), { scaleX: 0, opacity: 0, transformOrigin: "0% 50%", duration: 0.7, ease: "expo.out" }, 1.1)
        .from(q("web-card"), { ...pop, stagger: 0.08 }, 1.25)
        // The phone flies in and lands with a shockwave
        .from(q("app"), { ...mid, x: 130, y: -200, rotation: 16, opacity: 0, duration: 1, ease: "back.out(1.25)" }, 1.15)
        .from(q("app-shadow"), { ...mid, scale: 0, opacity: 0, duration: 1 }, 1.15)
        .fromTo(q("wave"), { ...mid, scale: 0.5, opacity: 0.9 }, { scale: 2.8, opacity: 0, duration: 1, ease: "power2.out", stagger: 0.18, immediateRender: false }, 1.85)
        .from(q("app-ui"), { y: 16, opacity: 0, duration: 0.45, stagger: 0.08 }, 1.8)
        .from(q("app-card"), { ...pop, stagger: 0.07 }, 1.9)
        // It connects: the roads draw out, the stations drop in at their ends, the tiles pop
        .from(q("trace"), { strokeDashoffset: 1, duration: 0.65, stagger: 0.1, ease: "power2.inOut" }, 2.15)
        .from(q("spot"), { ...mid, scale: 0, opacity: 0, duration: 0.5, stagger: 0.1 }, 2.4)
        .from(q("piece"), { y: -80, opacity: 0, duration: 0.75, ease: "bounce.out", stagger: 0.07 }, 2.45)
        .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.11 }, 2.7)
        .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.11 }, 2.6)
        // One light sweep across both screens to finish
        .to(q("shine"), { x: (_: number, el: SVGElement) => +el.dataset.w! + 170, duration: 1.1, ease: "power2.inOut", stagger: 0.25 }, 3.3)
        .timeScale(SPEED)

      gsap.set(root, { opacity: 1 }) // every start state is in place, so nothing flashes
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.intersectionRatio < 0.25) return
          io.disconnect()
          tl.play()
        },
        { threshold: 0.25 },
      )
      io.observe(root)
      return () => io.disconnect()
    })
    return () => mm.revert()
  }, [])

  return (
    <div ref={ref} className="opacity-0 motion-reduce:opacity-100 [@media(scripting:none)]:opacity-100">
      {children}
    </div>
  )
}
