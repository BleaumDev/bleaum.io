"use client"

import { useEffect, useRef, type ReactNode } from "react"
import gsap from "gsap"

// Returns a paused timeline over the art's data-s hooks. Define it outside the component, so it stays the same function.
export type Build = (root: HTMLElement, q: (name: string) => NodeListOf<SVGElement>) => gsap.core.Timeline

// Plays a hero illustration's entrance once, when the page loads (or, where the art starts below the fold, when it
// scrolls into view). The loops inside the art keep running afterwards. With reduced motion or no script the art
// simply shows finished.
export function HeroIntro({ build, children }: { build: Build; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current!
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = build(root, (name) => root.querySelectorAll<SVGElement>(`[data-s="${name}"]`))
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
  }, [build])

  return (
    <div ref={ref} className="opacity-0 motion-reduce:opacity-100 [@media(scripting:none)]:opacity-100">
      {children}
    </div>
  )
}
