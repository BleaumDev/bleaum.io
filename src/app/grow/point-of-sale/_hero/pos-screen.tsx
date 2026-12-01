"use client"

import { useEffect, useRef, type ReactNode } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { posScreen } from "@/components/views/hero-animation/hero-scene-fx"

gsap.registerPlugin(ScrollTrigger)

// Puts the hero tablet (<Tablet /> from hero-scene.tsx) on a page by itself and plays its order once.
// The tablet is a fixed 572 x 412, so --k scales it to the space. With reduced motion or no script it rests with two items in the cart.
export function PosScreen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => posScreen(ref.current!))
    return () => mm.revert()
  }, [])

  return (
    <div ref={ref} className="mx-auto h-[calc(412px*var(--k))] w-[calc(572px*var(--k))] [--k:.5] min-[360px]:[--k:.56] min-[420px]:[--k:.66] sm:[--k:.92] lg:[--k:.78] xl:[--k:.95]">
      <div className="h-[412px] w-[572px] origin-top-left scale-[var(--k)]">
        <div data-s="tablet">{children}</div>
      </div>
    </div>
  )
}
