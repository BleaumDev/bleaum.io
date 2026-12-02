import type { ComponentType } from "react"
import type { Metadata } from "next"
import {
  ArrowRightIcon,
  CheckIcon,
  // QuoteIcon, REVIEWS HIDDEN (website-updates/all-pages.md #15)
} from "lucide-react"
import * as icons from "@/components/icons/product-icons"
import { DemoLink, RevealOnScroll } from "@/components/views/home-client"
import * as ui from "@/components/views/home-ui"
import { ReportingCtaArt, ReportingHeroArt } from "./_hero/reporting-hero-art"

export const metadata: Metadata = {
  title: "Reporting & Analytics",
  description:
    "Live dashboards and customizable reports across every location, sales, inventory and customers.",
  keywords: ["retail reporting", "analytics dashboards", "custom reports", "multi-location reporting", "sales reports"],
}

type Icon = ComponentType<{ className?: string; delay?: number }>

// Copy is unchanged from the old page. website-updates/reporting.md #69 is already applied there, and the 15% margin
// and AI pricing quotes (#70) are already gone, so they stay out. The "Coming Soon" tags (#68), the 5-locations quote (#71)
// and the named testimonial (#15) wait on the business.
const benefits = ["See trends before they happen", "Multi-location in one view", "Compliance reports on autopilot"]

const features: { icon: Icon; title: string; text: string; items: string[]; highlight: string; soon?: boolean; quote?: string }[] = [
  {
    icon: icons.InsightsAssistantIcon,
    title: "AI-Powered Insights",
    text: "Get smart alerts, trend predictions, and AI-written summaries that actually help you make decisions.",
    items: ["Spot anomalies automatically", "Surface profitable segments", "AI-written report summaries"],
    highlight: "Coming Soon",
    soon: true,
  },
  {
    icon: icons.ReportingIcon,
    title: "Real-Time Dashboards",
    text: "See everything that matters—sales, inventory, customer behavior—updating live as it happens.",
    items: ["Custom filters & date ranges", "Built-in templates"],
    highlight: "Live Data",
    quote: "Finally, dashboards that actually make sense.",
  },
  {
    icon: icons.OneSystemIcon,
    title: "Multi-Location Command Center",
    text: "One view across all your stores. Compare performance, spot trends, manage everything from anywhere.",
    items: ["Location-based tracking", "Unified data streams", "Cross-store comparisons"],
    highlight: "Enterprise Ready",
    quote: "I can see all 5 locations at a glance. Game changer.",
  },
  {
    icon: icons.StateSyncIcon,
    title: "Automated Compliance Reports",
    text: "Never miss a deadline. Set it once, get reports delivered on schedule—formatted for compliance.",
    items: ["Scheduled reports", "One-click CSV exports", "Compliance-ready formats"],
    highlight: "Coming Soon!",
    soon: true,
  },
]

const tracked: { icon: Icon; title: string }[] = [
  { icon: icons.BasketIcon, title: "What's selling & What's not" },
  { icon: icons.StopwatchIcon, title: "Peak hours and slow periods" },
  { icon: icons.SegmentIcon, title: "Customer buying patterns" },
  { icon: icons.CustomerAssistantIcon, title: "Staff performance metrics" },
  { icon: icons.InventoryIcon, title: "Inventory turnover rates" },
  { icon: icons.PricingIcon, title: "Profit margins by product" },
]

const access: { icon: Icon; title: string; text: string }[] = [
  { icon: icons.MissionIcon, title: "Manager Dashboards", text: "Staff performance, daily targets, operational metrics" },
  { icon: icons.BoostIcon, title: "Owner Analytics", text: "P&L insights, growth trends, strategic planning data" },
  { icon: icons.PeopleIcon, title: "Team Collaboration", text: "Shared reports, comments, action items" },
]

const tick = <CheckIcon className="mt-1 size-4 shrink-0 text-h-accent" aria-hidden="true" />

export default function ReportingAnalyticsPage() {
  return (
    <div data-page="reporting-analytics" className={ui.root}>
      <RevealOnScroll />

      {/* Hero */}
      <section className={`relative overflow-hidden text-white ${ui.heroBg}`} aria-labelledby="rep-h">
        {/* No Bloom here: its dots would swallow the dotted trails */}
        <div className={`${ui.wrap} relative grid items-center gap-10 py-band lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <h1 id="rep-h" className={`${ui.h1} max-w-[20ch] animate-rise`}>
              Know your numbers. Grow your business.
            </h1>
            <p className="mt-5 max-w-[52ch] animate-rise text-[1.125rem] text-fog-200 [animation-delay:90ms]">
              Stop guessing, start knowing. Get real-time insights that actually help you make better decisions—not just
              prettier charts.
            </p>
            <ul className="mt-6 grid max-w-[52ch] animate-rise gap-3 text-fog-200 [animation-delay:180ms]">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-copper-400" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <div className={`${ui.actions} mt-8 animate-rise [animation-delay:270ms]`}>
              <DemoLink className={`${ui.btnCopper} ${ui.stack} gap-2`}>
                See Your Data Come Alive
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </DemoLink>
            </div>
          </div>
          {/* The magnifying glass over the spreadsheet, fed by the stores */}
          <div className="mx-auto w-full max-w-[33rem]">
            <ReportingHeroArt />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-pad" aria-label="Reporting features">
        <ul className={`${ui.wrap} grid gap-4 md:grid-cols-2 md:gap-6`}>
          {features.map((f, i) => (
            <li key={f.title} {...ui.rv(i % 2)}>
              {/* The reveal and the hover lift both set `transition`, so they sit on separate elements. */}
              <div className={`${ui.lift} group relative flex h-full flex-col overflow-hidden rounded-card border border-h-line bg-h-surface p-6 sm:p-8`}>
                <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#DF9770,transparent)] opacity-0 transition-opacity duration-250 group-hover:opacity-100" />
                <div className="mb-5 flex items-start justify-between gap-4">
                  <f.icon className="size-12 text-h-text" delay={0.2 + (i % 2) * 0.12} />
                  <span
                    className={`rounded-full px-3 py-1 text-[.8125rem] font-semibold ${f.soon ? "bg-copper-400 text-navy-900" : "bg-copper-400/[.16] text-h-accent"}`}
                  >
                    {f.highlight}
                  </span>
                </div>
                <h2 className={ui.h3}>{f.title}</h2>
                <p className="mt-3 text-[.9375rem] text-h-muted">{f.text}</p>
                <ul className="mt-5 grid gap-3 border-t border-h-line pt-5 text-[.9375rem]">
                  {f.items.map((t) => (
                    <li key={t} className="flex gap-3">
                      {tick}
                      {t}
                    </li>
                  ))}
                </ul>
                {f.quote && (
                  <div className="mt-auto pt-6">
                    <p className="border-l-2 border-copper-400 pl-4 font-display text-[1rem] font-medium leading-[1.5]">
                      &ldquo;{f.quote}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* What you'll track */}
      <section className="bg-h-surface2 py-pad" aria-labelledby="track-h">
        <div className={ui.wrap}>
          <div {...ui.rv(0, "max-w-[60ch]")}>
            <span className={ui.dotmark} aria-hidden="true" />
            <h2 id="track-h" className={ui.h2}>Track Everything That Matters</h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tracked.map((t, i) => (
              <li key={t.title} {...ui.rv(i % 3)}>
                <div className={`${ui.lift} flex items-center gap-4 rounded-card border border-h-line bg-h-surface p-5`}>
                  <t.icon className="size-11 text-h-text" delay={0.2 + (i % 3) * 0.12} />
                  <span className={ui.h3}>{t.title}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REVIEWS HIDDEN (website-updates/all-pages.md #15)
      <section className="py-pad" aria-labelledby="story-h">
        <div className={ui.wrap}>
          <div {...ui.rv(0, "max-w-[60ch]")}>
            <span className={ui.dotmark} aria-hidden="true" />
            <h2 id="story-h" className={ui.h2}>Real Results from Real Retailers</h2>
          </div>
          <figure {...ui.rv(1, `${ui.lift} mt-10 flex max-w-[64ch] flex-col gap-5 rounded-card border border-h-line bg-h-surface p-6 sm:p-8`)}>
            <span className="grid size-11 place-items-center rounded-ctl bg-navy-800 text-copper-400">
              <QuoteIcon className="size-5" />
            </span>
            <blockquote className="font-display text-[1.25rem] font-medium leading-[1.5]">
              &ldquo;Before Bleaum, I was flying blind. Now I know exactly which products to push, when to staff up, and
              where my money&apos;s going.&rdquo;
            </blockquote>
            <figcaption className="border-t border-h-line pt-5">
              <span className="block font-semibold">Perry Jones</span>
              <span className="block text-[.9375rem] text-h-muted">Centered by Design</span>
            </figcaption>
          </figure>
        </div>
      </section> */}

      {/* Access control. home-dk equals the page background in dark mode, so the gradient keeps the band apart. */}
      <section className={`home-dk py-pad ${ui.heroBg}`} aria-labelledby="acc-h">
        <div className={ui.wrap}>
          <div {...ui.rv(0, "max-w-[60ch]")}>
            <span className={ui.dotmark} aria-hidden="true" />
            <h2 id="acc-h" className={ui.h2}>Right Data, Right People, Right Time</h2>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {access.map((a, i) => (
              <li key={a.title} {...ui.rv(i)}>
                <div className={`${ui.lift} flex h-full flex-col gap-3 rounded-card border border-h-line bg-h-surface p-6`}>
                  <a.icon className="size-11 text-h-text" delay={0.2 + i * 0.12} />
                  <h3 className={ui.h3}>{a.title}</h3>
                  <p className="text-[.9375rem] text-h-muted">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call to action */}
      <section className={`relative overflow-hidden py-pad text-white ${ui.ctaBg}`} aria-labelledby="cta-h">
        {/* No Bloom here: the art prints the mark on its own floor */}
        <div className={`${ui.wrap} grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div {...ui.rv(0, "relative max-w-[60ch]")}>
            <h2 id="cta-h" className={`${ui.heading} text-h2 font-normal`}>Turn Data Into Decisions</h2>
            <p className="mt-3 text-[1.25rem] text-fog-200">
              Stop drowning in spreadsheets. See your business clearly, make moves confidently, and grow faster with
              insights that actually matter.
            </p>
            <div className={`${ui.actions} mt-7`}>
              <DemoLink className={`${ui.btnCopper} ${ui.stack} gap-2`}>
                Book Your Demo
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </DemoLink>
            </div>
          </div>
          {/* Up from the spreadsheets, bar by bar, to a decision */}
          <div className="mx-auto w-full max-w-[31rem]">
            <ReportingCtaArt />
          </div>
        </div>
      </section>
    </div>
  )
}
