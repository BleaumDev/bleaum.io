"use client"

import type { ReactNode } from "react"
import gsap from "gsap"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { HeroIntro, type Build } from "@/components/views/hero-animation/hero-intro"

gsap.registerPlugin(MotionPathPlugin)

const SPEED = 1 // raise to play everything faster (the icon delays in delivery-hero-art.tsx assume 1)

const mid = { transformOrigin: "50% 50%" }
const foot = { transformOrigin: "50% 100%" }

// One delivery round, over and over: the order reaches the phone, the van drives to three doors, the last one signs.
// One timeline, so the van, the route behind it and the ticks can't drift apart.
function round(q: Parameters<Build>[1]) {
  const [van, vanX, vanY, body, token, rows, rowOk, parcels, pending, done, progress, sign, idok, tapbtn] = [
    "van", "van-x", "van-y", "van-body", "token", "row", "row-ok", "parcel", "pending", "done", "progress", "sign", "idok", "tapbtn",
  ].map(q)
  const pts = van[0].dataset.pts!.split(" ").map((p) => p.split(",").map(Number))
  // How far along the route each point is, 0 to 1
  const along = pts.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0], [])
  const at = (i: number) => along[i] / along[along.length - 1]
  const start = { x: pts[0][0], y: pts[0][1] }

  // How the scene waits for an order (the markup shows the round finished)
  gsap.set(van, start)
  gsap.set(vanX, { opacity: 1 })
  gsap.set(vanY, { opacity: 0 })
  gsap.set(progress, { strokeDashoffset: 1 })
  gsap.set(sign, { strokeDashoffset: 1 })
  gsap.set(rows, { opacity: 0, x: 18 })
  gsap.set(rowOk, { ...mid, scale: 0 })
  gsap.set(idok, { ...mid, scale: 0 })
  gsap.set(parcels, { opacity: 0 })
  gsap.set(done, { ...foot, scale: 0 })
  gsap.set(pending, { ...foot, opacity: 1 })

  const tl = gsap
    .timeline({ repeat: -1, repeatDelay: 0.2 })
    // The order leaves the store and lands on the driver's phone as a list of stops
    .fromTo(token, { motionPath: { path: token[0].dataset.path!, end: 0 } }, { motionPath: { path: token[0].dataset.path! }, duration: 0.9, ease: "power1.inOut", immediateRender: false }, 0.1)
    .to(token, { opacity: 1, duration: 0.15 }, 0.1)
    .to(token, { opacity: 0, duration: 0.15 }, 0.9)
    .to(rows, { opacity: 1, x: 0, duration: 0.4, ease: "back.out(2)", stagger: 0.1 }, 0.95)

  // One straight stretch. The van faces the way it drives, and the route fills in behind it.
  const drive = (leg: number, t: number, duration: number, ease: string) => {
    const downRight = pts[leg + 1][0] > pts[leg][0]
    tl.set(vanX, { opacity: downRight ? 1 : 0 }, t)
      .set(vanY, { opacity: downRight ? 0 : 1 }, t)
      .fromTo(van, { x: pts[leg][0], y: pts[leg][1] }, { x: pts[leg + 1][0], y: pts[leg + 1][1], duration, ease, immediateRender: false }, t)
      .fromTo(progress, { strokeDashoffset: 1 - at(leg) }, { strokeDashoffset: 1 - at(leg + 1), duration, ease, immediateRender: false }, t)
  }
  // At a door: the van settles, the parcel hops out, the driver taps once, the pin and the stop tick off
  const arrive = (i: number, t: number) => {
    const el = parcels[i] as SVGElement
    const [dx, dy] = [+el.dataset.dx!, +el.dataset.dy!]
    tl.to(body, { y: 3, duration: 0.09, yoyo: true, repeat: 1 }, t)
      .fromTo(el, { ...mid, x: dx, scale: 0.4, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, t + 0.1)
      .fromTo(el, { y: dy }, { keyframes: { y: [dy, dy - 30, 0] }, duration: 0.5, ease: "none", immediateRender: false }, t + 0.1)
      .to(tapbtn, { ...mid, scale: 0.9, duration: 0.11, yoyo: true, repeat: 1 }, t + 0.45)
      .to(pending[i], { scale: 0, duration: 0.2 }, t + 0.5)
      .to(done[i], { scale: 1, duration: 0.5, ease: "back.out(3)" }, t + 0.62)
      .to(rowOk[i], { scale: 1, duration: 0.4, ease: "back.out(3.5)" }, t + 0.62)
  }

  drive(0, 1.5, 0.55, "power1.in")
  drive(1, 2.05, 0.6, "power1.out")
  arrive(0, 2.65)
  drive(2, 3.65, 0.45, "power1.in")
  drive(3, 4.1, 0.6, "power1.out")
  arrive(1, 4.7)
  drive(4, 5.7, 0.5, "power1.in")
  drive(5, 6.2, 0.55, "power1.out")
  arrive(2, 6.75)

  // The last door: ID checked and signed for. Then clear the board and send the van back to the store.
  return tl
    .to(sign, { strokeDashoffset: 0, duration: 0.8, ease: "power1.inOut" }, 7.5)
    .to(idok, { scale: 1, duration: 0.5, ease: "back.out(3)" }, 8.25)
    .fromTo(q("burst"), { ...mid, x: 0, y: 0, scale: 1, opacity: 1 }, { x: (_: number, el: SVGElement) => +el.dataset.dx!, y: (_: number, el: SVGElement) => +el.dataset.dy!, scale: 0, opacity: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, 8.25)
    .to([van, progress, sign, parcels], { opacity: 0, duration: 0.35 }, 10)
    .to(rows, { opacity: 0, x: 18, duration: 0.35, stagger: 0.05 }, 10)
    .to([rowOk, idok, done], { scale: 0, duration: 0.3 }, 10.1)
    .to(pending, { scale: 1, duration: 0.4, ease: "back.out(3)" }, 10.3)
    .set(van, start, 10.5)
    .set(vanX, { opacity: 1 }, 10.5)
    .set(vanY, { opacity: 0 }, 10.5)
    .set([progress, sign], { strokeDashoffset: 1, opacity: 1 }, 10.5)
    .to(van, { opacity: 1, duration: 0.35 }, 10.55)
}

// The entrance of the delivery hero art: the city rises and builds itself, the route draws out, the van pulls up at the
// store, the phone swings in and the round begins. It animates the data-s hooks in delivery-hero-art.tsx
// (hero-intro.tsx says when it plays).
const build: Build = (_root, q) => {
  // Loops that run for as long as the page is open: the van's GPS signal, the bobbing pins, the floating phone
  const gps = gsap.fromTo(q("gps"), { ...mid, scale: 0.3, opacity: 0.9 }, { scale: 1.25, opacity: 0, duration: 1.6, ease: "power1.out", stagger: { each: 0.8, repeat: -1 } })
  const bob = gsap.to(q("bob"), { y: -6, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.3, yoyo: true, repeat: -1 } })
  const hover = gsap.to(q("hover"), { y: -8, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 })
  const loop = round(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(q("shadow"), { ...mid, scale: 0, opacity: 0, duration: 0.9 }, 0)
      // The city rises, its blocks drop into the street grid and the buildings spring up
      .from(q("city"), { ...mid, y: 220, scale: 0.6, opacity: 0, duration: 0.95, ease: "back.out(1.3)" }, 0)
      .from(q("block"), { y: -110, opacity: 0, duration: 0.55, ease: "back.out(1.4)", stagger: { each: 0.05, from: "random" } }, 0.4)
      .from(q("store"), { y: -150, opacity: 0, duration: 0.75, ease: "bounce.out" }, 0.9)
      .from(q("bldg"), { ...foot, scaleY: 0, opacity: 0, duration: 0.6, ease: "back.out(2.2)", stagger: { each: 0.045, from: "random" } }, 1.05)
      .from(q("zone"), { ...mid, scale: 0.2, opacity: 0, duration: 0.8, ease: "back.out(1.5)" }, 1.6)
      // The route draws out, a pin drops on each home and the van pulls up outside the store
      .from(q("trace"), { strokeDashoffset: 1, duration: 1, ease: "power2.inOut" }, 1.8)
      .from(q("pin-in"), { y: -130, opacity: 0, duration: 0.7, ease: "bounce.out", stagger: 0.2 }, 2)
      .from(q("van-in"), { x: -90, y: -52, opacity: 0, duration: 0.75, ease: "back.out(1.5)" }, 2.1)
      // The phone swings in, the order trail links it to the store and the tiles pop
      .from(q("phone"), { ...mid, x: 190, y: -60, rotation: 34, scale: 0.4, opacity: 0, duration: 0.95, ease: "back.out(1.4)" }, 2)
      .from(q("order-trace"), { strokeDashoffset: 1, duration: 0.6, ease: "power2.inOut" }, 2.6)
      .from(q("tile"), { ...mid, scale: 0.2, rotation: -30, opacity: 0, duration: 0.7, ease: "back.out(2.6)", stagger: 0.14 }, 2.5)
      .from(q("tie"), { opacity: 0, duration: 0.35, stagger: 0.14 }, 2.65)
      .to(q("shine"), { x: (_: number, el: SVGElement) => +el.dataset.w! + 220, duration: 1, ease: "power2.inOut" }, 2.95)
      .add(hover, 3)
      .add(bob, 2.9)
      .add(gps, 2.9)
      .add(loop, 3.2)
      .timeScale(SPEED)
  )
}

// The call-to-action art's delivery, over and over: drive up, drop off, the customer waves, drive on.
function dropOff(q: Parameters<Build>[1]) {
  const [van, body, parcel, pending, done, progress, person, heart, noteOk, steps] = [
    "van", "van-body", "parcel", "pending", "done", "progress", "person", "heart", "note-ok", "step",
  ].map(q)
  const { dataset } = van[0]
  const point = (s: string) => {
    const [x, y] = s.split(",").map(Number)
    return { x, y }
  }
  const [start, leave] = [point(dataset.from!), point(dataset.to!)]
  const drawn = { start: +dataset.start!, park: +dataset.park! }
  const el = parcel[0] as SVGElement
  const [dx, dy] = [+el.dataset.dx!, +el.dataset.dy!]
  const left = { transformOrigin: "0% 50%" }

  // How the street waits for the van (the markup shows the order delivered)
  gsap.set(van, { ...start, opacity: 0 })
  gsap.set(progress, { attr: { "stroke-dasharray": `${drawn.start} 2` } })
  gsap.set(parcel, { opacity: 0 })
  gsap.set(done, { ...foot, scale: 0 })
  gsap.set(pending, { ...foot, opacity: 1 })
  gsap.set(heart, { ...foot, scale: 0 })
  gsap.set(noteOk, { ...mid, scale: 0 })
  gsap.set([steps[1], steps[2]], { ...left, scaleX: 0 })

  return (
    gsap
      .timeline({ repeat: -1, repeatDelay: 0.2 })
      .to(van, { opacity: 1, duration: 0.3 }, 0.1)
      .to(van, { x: 0, y: 0, duration: 1.5, ease: "power2.inOut" }, 0.1)
      .to(progress, { attr: { "stroke-dasharray": `${drawn.park} 2` }, duration: 1.5, ease: "power2.inOut" }, 0.1)
      .to(steps[1], { scaleX: 1, duration: 1.5, ease: "power1.inOut" }, 0.1)
      .to(body, { y: 3, duration: 0.09, yoyo: true, repeat: 1 }, 1.65)
      .fromTo(el, { ...mid, x: dx, scale: 0.4, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.6, ease: "power1.out", immediateRender: false }, 1.8)
      .fromTo(el, { y: dy }, { keyframes: { y: [dy, dy - 34, 0] }, duration: 0.6, ease: "none", immediateRender: false }, 1.8)
      // Delivered: the pin and the update tick over, the customer hops and is happy about it
      .to(pending, { scale: 0, duration: 0.2 }, 2.35)
      .to(done, { scale: 1, duration: 0.5, ease: "back.out(3)" }, 2.45)
      .to(steps[2], { scaleX: 1, duration: 0.35 }, 2.4)
      .to(noteOk, { scale: 1, duration: 0.5, ease: "back.out(3)" }, 2.6)
      .fromTo(q("burst"), { ...mid, x: 0, y: 0, scale: 1, opacity: 1 }, { x: (_: number, b: SVGElement) => +b.dataset.dx!, y: (_: number, b: SVGElement) => +b.dataset.dy!, scale: 0, opacity: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, 2.5)
      .to(person, { y: -9, duration: 0.18, yoyo: true, repeat: 3, ease: "power2.out" }, 2.55)
      .fromTo(q("arm"), { rotation: 0, transformOrigin: "0% 100%" }, { rotation: -35, duration: 0.18, yoyo: true, repeat: 5, immediateRender: false }, 2.55)
      .to(heart, { scale: 1, duration: 0.55, ease: "back.out(2.6)" }, 2.75)
      // On to the next one, then clear the doorstep
      .to(van, { ...leave, duration: 0.9, ease: "power2.in" }, 5.4)
      .to(van, { opacity: 0, duration: 0.3 }, 6)
      .to(progress, { opacity: 0, duration: 0.35 }, 6)
      .to([parcel, steps[1], steps[2]], { opacity: 0, duration: 0.35 }, 6)
      .to([heart, noteOk, done], { scale: 0, duration: 0.3 }, 6.1)
      .to(pending, { scale: 1, duration: 0.4, ease: "back.out(3)" }, 6.35)
      .set(van, start, 6.5)
      .set(progress, { attr: { "stroke-dasharray": `${drawn.start} 2` }, opacity: 1 }, 6.5)
      .set([steps[1], steps[2]], { scaleX: 0, opacity: 1 }, 6.5)
  )
}

const buildCta: Build = (root, q) => {
  const gps = gsap.fromTo(q("gps"), { ...mid, scale: 0.3, opacity: 0.9 }, { scale: 1.25, opacity: 0, duration: 1.6, ease: "power1.out", stagger: { each: 0.8, repeat: -1 } })
  const bob = gsap.to(q("bob"), { y: -6, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.3, yoyo: true, repeat: -1 } })
  const loop = dropOff(q)

  return (
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(root.querySelectorAll('[data-s="floor"] circle'), { attr: { r: 0 }, duration: 0.6, ease: "back.out(3)", stagger: (_: number, c: Element) => Math.hypot(+c.getAttribute("cx")!, +c.getAttribute("cy")!) * 0.003 }, 0)
      .from(q("shadow"), { ...mid, scale: 0, opacity: 0, duration: 0.8 }, 0.1)
      .from(q("city"), { ...mid, y: 140, scale: 0.65, opacity: 0, duration: 0.85, ease: "back.out(1.3)" }, 0.1)
      .from(q("bldg"), { ...foot, scaleY: 0, opacity: 0, duration: 0.6, ease: "back.out(2.2)", stagger: 0.07 }, 0.6)
      .from(q("pin-in"), { y: -80, opacity: 0, duration: 0.7, ease: "bounce.out" }, 1)
      .from(q("person"), { y: -50, opacity: 0, duration: 0.6, ease: "bounce.out" }, 1.15)
      .from(q("note"), { ...mid, x: 110, scale: 0.4, rotation: 20, opacity: 0, duration: 0.8, ease: "back.out(1.6)" }, 0.9)
      .from(q("tie"), { opacity: 0, duration: 0.35 }, 1.4)
      .add(bob, 1.5)
      .add(gps, 1.5)
      .add(loop, 1.6)
      .timeScale(SPEED)
  )
}

export const DeliveryCtaIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={buildCta}>{children}</HeroIntro>

export const DeliveryHeroIntro = ({ children }: { children: ReactNode }) => <HeroIntro build={build}>{children}</HeroIntro>
