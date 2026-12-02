import type { ComponentType } from "react"
import type { Metadata } from "next"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import * as icons from "@/components/icons/product-icons"
import { DemoLink, RevealOnScroll } from "@/components/views/home-client"
import * as ui from "@/components/views/home-ui"
import { DeliveryCtaArt, DeliveryHeroArt } from "./_hero/delivery-hero-art"

export const metadata: Metadata = {
  title: "Delivery",
  description:
    "Route planning, a connected driver app, live tracking and ID and signature checks for retail delivery.",
  keywords: ["retail delivery software", "route planning", "driver app", "live delivery tracking", "ID and signature checks"],
}

type Feature = { icon: ComponentType<{ className?: string; delay?: number }>; title: string; text: string; items: string[] }

// Copy is unchanged from the old page; website-updates/delivery.md #64 and #65 are already applied.
const core: Feature[] = [
  {
    icon: icons.OrderDoorIcon,
    title: "From Order to Door—No Guesswork",
    text: "No more switching tabs or copying addresses. Orders flow straight from your POS to the driver app.",
    items: [
      "Orders go right from POS to driver app—no manual entry",
      "Inventory updates in real time as you pack and deliver",
      "Routes, manifests, and compliance—all in one place",
    ],
  },
  {
    icon: icons.DriverAppIcon,
    title: "A Driver App Drivers Actually Like",
    text: "No more lost drivers or missed stops. Focus on delivering, not troubleshooting.",
    items: [
      "Turn-by-turn navigation built in",
      "Route optimization for multiple stops",
      "One-tap status: On Route, Delivered, Delayed",
      "Digital ID check and signature capture",
    ],
  },
  {
    icon: icons.ZoneIcon,
    title: "Zones, GPS, and Full Control",
    text: "Set your own rules—by zone, GPS, time, or order value. Deliver where and when you want.",
    items: [
      "Zone-based or GPS-based route generation",
      "Dynamic delivery windows based on availability",
      "Scheduled or on-demand delivery—your choice",
      "Adjust pricing, fees, and limits per region",
    ],
  },
  {
    icon: icons.WholesaleIcon,
    title: "Inventory on Wheels—No More Guesswork",
    text: "Track every item, every stop, every time. Compliance is built in.",
    items: [
      "Real-time inventory syncing with POS",
      "Vehicle load limits and compliance rules",
      "Automated return-to-store workflows",
      "Full traceability from pack to delivery",
    ],
  },
]

const more: Feature[] = [
  {
    icon: icons.DeliveryIcon,
    title: "Deliver More, Stress Less",
    text: "Whether you've got one driver or a fleet, deliver more, faster—with less stress.",
    items: [
      "Assign and batch multiple orders per route",
      "Auto-prioritize based on time sensitivity",
      "Customize workflows per driver or store",
      "Review daily performance with built-in analytics",
    ],
  },
  {
    icon: icons.EtaIcon,
    title: "Customers Know Exactly What's Happening",
    text: "No more 'where's my order?' calls. Real-time updates and driver ETAs.",
    items: [
      "Real-time order updates via SMS or app",
      "Driver ETAs and delivery tracking",
      "Custom notifications when order is on the way",
      "Reorder in one tap from past delivery history",
    ],
  },
]

// The hero's selling lines are the page's own, from the cards below: no new copy.
const heroPoints = [core[0].items[0], core[1].items[1], core[1].items[3]]

function Card({ f, i }: { f: Feature; i: number }) {
  return (
    // The reveal and the hover lift both set `transition`, so they sit on separate elements.
    <li {...ui.rv(i)}>
      <div className={`${ui.lift} group relative flex h-full flex-col overflow-hidden rounded-card border border-h-line bg-h-surface p-6 sm:p-8`}>
        <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#DF9770,transparent)] opacity-0 transition-opacity duration-250 group-hover:opacity-100" />
        <f.icon className="mb-5 size-14 text-h-text" delay={0.2 + i * 0.12} />
        <h2 className={ui.h3}>{f.title}</h2>
        <p className="mt-2 text-[.9375rem] text-h-muted">{f.text}</p>
        <ul className="mt-5 grid gap-3 border-t border-h-line pt-5 text-[.9375rem]">
          {f.items.map((t) => (
            <li key={t} className="flex gap-3">
              <CheckIcon className="mt-1 size-4 shrink-0 text-h-accent" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function DeliveryPage() {
  return (
    <div data-page="delivery" className={ui.root}>
      <RevealOnScroll />

      {/* Hero */}
      <section className={`relative overflow-hidden text-white ${ui.heroBg}`} aria-labelledby="delivery-h">
        {/* No Bloom here: its dots would swallow the dotted trails */}
        <div className={`${ui.wrap} relative grid items-center gap-10 py-band lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <h1 id="delivery-h" className={`${ui.h1} max-w-[16ch] animate-rise`}>
              Bleaum Last-Mile Delivery
            </h1>
            <p className={`${ui.heading} mt-5 animate-rise text-[clamp(1.625rem,1.2rem+1.5vw,2.25rem)] font-medium [animation-delay:90ms]`}>
              <span className="block">Real-time routes.</span> <span className="block">Fewer headaches.</span>{" "}
              <span className="block text-copper-400">Happy customers.</span>
            </p>
            <p className="mt-5 max-w-[52ch] animate-rise text-[1.125rem] text-fog-200 [animation-delay:150ms]">
              We built Bleaum Delivery after too many nights tracking down lost drivers, fixing manifest mistakes, and
              fielding &quot;where&apos;s my order?&quot; calls. Now, your team can see every order, every route, and every
              delivery—live.
            </p>
            <ul className="mt-6 grid animate-rise gap-2.5 border-t border-white/15 pt-6 [animation-delay:210ms]">
              {heroPoints.map((t) => (
                <li key={t} className="flex gap-3 font-medium">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-copper-400" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <div className={`${ui.actions} mt-8 animate-rise [animation-delay:270ms]`}>
              <DemoLink className={`${ui.btnCopper} ${ui.stack} gap-2`}>
                Book a Demo
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </DemoLink>
            </div>
          </div>
          {/* An order travelling from the store to the driver app, then out to three doors */}
          <div className="mx-auto w-full max-w-[34rem]">
            <DeliveryHeroArt />
          </div>
        </div>
      </section>

      {/* Core features */}
      <section className="py-pad" aria-label="Delivery features">
        <ul className={`${ui.wrap} grid gap-4 md:grid-cols-2 md:gap-6`}>
          {core.map((f, i) => (
            <Card key={f.title} f={f} i={i % 2} />
          ))}
        </ul>
      </section>

      {/* Speed and customer updates */}
      <section className="bg-h-surface2 py-pad" aria-label="Faster deliveries and customer updates">
        <ul className={`${ui.wrap} grid gap-4 md:grid-cols-2 md:gap-6`}>
          {more.map((f, i) => (
            <Card key={f.title} f={f} i={i} />
          ))}
        </ul>
      </section>

      {/* Call to action */}
      <section className={`relative overflow-hidden py-pad text-white ${ui.ctaBg}`} aria-labelledby="cta-h">
        {/* No Bloom here: the art prints the mark on its own floor */}
        <div className={`${ui.wrap} grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div {...ui.rv(0, "relative max-w-[60ch]")}>
            <icons.DeliveryIcon className="mb-4 size-16 text-white" delay={0.2} />
            <h2 id="cta-h" className={`${ui.heading} text-h2 font-normal`}>Ready for Delivery That Just Works?</h2>
            <p className="mt-3 text-[1.25rem] text-fog-200">
              Want to see how Bleaum Delivery could work for your team? Let&apos;s set up a quick demo and show you the
              difference.
            </p>
            <div className={`${ui.actions} mt-7`}>
              <DemoLink className={`${ui.btnCopper} ${ui.stack}`}>
                <span className="hidden sm:inline">Schedule a Demo to See It in Action</span>
                <span className="sm:hidden">Schedule a Demo</span>
              </DemoLink>
            </div>
          </div>
          {/* The van at the door, the parcel delivered, the customer updated */}
          <div className="mx-auto w-full max-w-[31rem]">
            <DeliveryCtaArt />
          </div>
        </div>
      </section>
    </div>
  )
}
