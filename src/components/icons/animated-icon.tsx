"use client"

import { useEffect, useRef, type ReactNode } from "react"
import gsap from "gsap"

// The 48×48 frame every icon in this folder draws into. It assembles itself when you scroll down to it
// or its closed menu opens (not again on the way back up):
// copper [data-dot]s burst out of the center, the [data-draw] lines draw in, the [data-pop] accent springs
// into place, then the dots keep a slow twinkle. Skipped for prefers-reduced-motion; without JS it shows finished.
// Lines follow the text color (`text-*` on the icon or a parent). Hover moves play when a parent has class "group".
export function AnimatedIcon({ children, className = "size-14", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const el = ref.current!
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = (s: string) => el.querySelectorAll<SVGElement>(s)
      const [dots, lines, pops] = [q("[data-dot]"), q("[data-draw]"), q("[data-pop]")]
      const fromCenter = (axis: "cx" | "cy") => (_: number, d: SVGElement) => 24 - +d.getAttribute(axis)!
      // Not every icon has all three parts, and GSAP warns about an empty target, so each step needs its parts
      const tl = gsap.timeline({ paused: true, delay })
      if (dots.length) tl.from(dots, { x: fromCenter("cx"), y: fromCenter("cy"), scale: 0, transformOrigin: "50% 50%", duration: 0.7, stagger: 0.05, ease: "back.out(2.5)" })
      if (lines.length) tl.from(lines, { strokeDashoffset: 1.05, duration: 0.8, stagger: 0.1, ease: "power2.inOut" }, 0.15)
      if (pops.length) tl.from(pops, { scale: 0, rotate: -60, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(2.5)" }, "-=0.45")
      if (dots.length) tl.to(dots, { opacity: 0.35, duration: 1.4, ease: "sine.inOut", stagger: { each: 0.35, from: "random", repeat: -1, yoyo: true } })
      // Plays once the icon is half on screen (scrolled to, or its header menu opened).
      // Resets only once it is fully gone below the screen, or hidden with its closed menu (a zero-size box), so
      // scrolling down to it plays it again. One that leaves off the top stays finished for the scroll back up.
      // IntersectionObserver, not ScrollTrigger: it also sees a display:none parent (a closed menu) being shown.
      let played = false
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.intersectionRatio >= 0.5 && !played) {
            played = true
            tl.restart(true)
          } else if (!e.isIntersecting && played && (e.boundingClientRect.top > 0 || !e.boundingClientRect.height)) {
            played = false
            tl.pause(0)
          }
        },
        { threshold: [0, 0.5] },
      )
      io.observe(el)
      return () => io.disconnect()
    })
    return () => mm.revert()
  }, [delay])

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`block shrink-0 overflow-visible stroke-current ${className}`}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}
