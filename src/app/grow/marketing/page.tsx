import { Fragment, type ComponentType } from "react"
import type { Metadata } from "next"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import * as icons from "@/components/icons/product-icons"
import { Bloom } from "@/components/views/bloom"
import { DemoLink, RevealOnScroll } from "@/components/views/home-client"
import * as ui from "@/components/views/home-ui"
import { Road } from "@/components/views/hero-animation/hero-parts"
import { MarketingHeroArt } from "./_hero/marketing-hero-art"

export const metadata: Metadata = {
  title: "Marketing & Loyalty",
  description:
    "Loyalty programs, campaigns and customer segments that bring shoppers back, all connected to your POS.",
  keywords: ["loyalty program software", "retail marketing", "customer segments", "marketing campaigns", "customer retention"],
}

type Icon = ComponentType<{ className?: string; delay?: number }>

// Copy is unchanged from the old page. website-updates/marketing.md #51 is already applied, and the 40% and
// 2.3x claims (#49, #50) stay out. The "Coming Soon" tags (#48) and the 300+ count (#52) wait on the business.
const benefits = ["Personal messages that convert", "Loyalty programs that work", "Results you can actually see"]

const features: { icon: Icon; title: string; text: string; items: string[]; tag: string; quote?: string }[] = [
  {
    icon: icons.CampaignIcon,
    title: "Smart Email & SMS Campaigns",
    text: "Send the right message at the right time. No marketing degree required—just results.",
    items: ["Drag-and-drop campaign builder", "Pre-built templates", "A/B testing built-in"],
    tag: "Coming Soon",
  },
  {
    icon: icons.SegmentIcon,
    title: "Customer Segmentation That Works",
    text: "Target based on real behavior—purchase history, visit frequency, favorite products.",
    items: ["Smart customer segments", "Behavioral triggers", "Purchase-based targeting"],
    tag: "Coming Soon",
  },
  {
    icon: icons.MarketingIcon,
    title: "Loyalty Programs That Stick",
    text: "Keep customers coming back with rewards they actually want—and you can actually afford.",
    items: ["Points & rewards system", "VIP tiers", "Birthday & anniversary perks"],
    tag: "Built-In",
    quote: "Our regulars spend more since we launched loyalty.",
  },
  {
    icon: icons.ReportingIcon,
    title: "Real-Time Results",
    text: "See what's working instantly. Track opens, clicks, sales, and ROI—all in one dashboard.",
    items: ["Live campaign tracking", "Revenue attribution", "Customer journey insights"],
    tag: "Live Data",
    quote: "I know exactly which campaigns pay for themselves.",
  },
]

const automation: { icon: Icon; title: string; text: string }[] = [
  {
    icon: icons.LightningIcon,
    title: "Smart Triggers & Automated Campaigns",
    text: "Smart triggers, push notifications, and seamless campaigns that work across web, app, and in-store",
  },
  {
    icon: icons.PushIcon,
    title: "Push Notifications on Mobile",
    text: "Reach customers instantly through personalized, scheduled push alerts in your branded mobile app.",
  },
  {
    icon: icons.ReferIcon,
    title: "Welcome New Customers",
    text: "First-time visitor? Send a warm welcome with an automatic offer via text or app notification.",
  },
  {
    icon: icons.WinBackIcon,
    title: "Win Back Lost Customers",
    text: "Haven't seen them in 30 days? Auto-send a \"We miss you\" deal to bring them back.",
  },
  {
    icon: icons.BirthdayIcon,
    title: "Birthday & Anniversary Rewards",
    text: "Send personalized messages and gifts tied to key dates—fully automated.",
  },
  {
    icon: icons.DealIcon,
    title: "BOGO & Targeted Deals",
    text: "Run mix-and-match promotions, category-specific discounts, or time-sensitive flash sales across both web and app.",
  },
  {
    icon: icons.QrIcon,
    title: "Loyalty QR Code Scanning",
    text: "Let customers scan in-store with your mobile app to earn and redeem loyalty points instantly.",
  },
  {
    icon: icons.NotificationsIcon,
    title: "Loyalty Point Reminders",
    text: "Nudge customers when they're close to rewards—automatically.",
  },
  {
    icon: icons.InventoryIcon,
    title: "Low Stock Alerts for VIPs",
    text: "Let your best customers know when top products are about to run out.",
  },
  {
    icon: icons.BoostIcon,
    title: "Slow Day Boosters",
    text: "Having a quiet Tuesday? Auto-send limited-time offers to nearby customers via app or SMS.",
  },
  {
    icon: icons.DevicesIcon,
    title: "Syncs with Your Website & Storefront",
    text: "Every campaign works across your online store, ecommerce, and in-store checkout—automatically.",
  },
]

const mobile: { icon: Icon; title: string; text: string }[] = [
  {
    icon: icons.PushIcon,
    title: "Push Notifications",
    text: "Send targeted messages straight to their lock screen through your custom mobile app—fast, personal, and action-driven.",
  },
  {
    icon: icons.StoreIcon,
    title: "Website & App Sync",
    text: "Every promo, deal, or flash alert goes live across your app and website automatically—no double entry, no delays.",
  },
]

const tick = <CheckIcon className="mt-1 size-4 shrink-0 text-h-accent" aria-hidden="true" />
const tickDk = <CheckIcon className="mt-1 size-4 shrink-0 text-copper-400" aria-hidden="true" />
const dot = <span className={ui.dotmark} aria-hidden="true" />
const card = `${ui.lift} group flex h-full rounded-card border border-h-line bg-h-surface`

// The wide first card of the autopilot band shows the idea as a picture: a trigger fires, a push goes out, a reward lands.
const FLOW: Icon[] = [icons.LightningIcon, icons.PushIcon, icons.GiftIcon]
function Flow() {
  return (
    <div className="flex items-center justify-center gap-1" aria-hidden="true">
      {FLOW.map((I, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <svg viewBox="0 0 48 24" className="w-8 shrink-0 overflow-visible sm:w-12" fill="none">
              <Road from={[3, 12]} to={[45, 12]} i={i} />
            </svg>
          )}
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-h-line bg-h-bg">
            <I className="size-10 text-h-text" delay={0.4 + i * 0.35} />
          </span>
        </Fragment>
      ))}
    </div>
  )
}

export default function MarketingPage() {
  return (
    <div data-page="marketing" className={ui.root}>
      <RevealOnScroll />

      {/* Hero */}
      <section className={`relative overflow-hidden text-white ${ui.heroBg}`} aria-labelledby="mkt-h">
        {/* No Bloom here: its dots would swallow the dotted trails, and the art has the mark on its floor */}
        <div className={`${ui.wrap} relative grid items-center gap-10 py-band lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <h1 id="mkt-h" className={`${ui.h1} max-w-[16ch] animate-rise`}>
              Turn customers into regulars
            </h1>
            <p className="mt-5 max-w-[52ch] animate-rise text-[1.125rem] text-fog-200 [animation-delay:90ms]">
              Stop blasting everyone with the same promo. Send the right message, to the right people, at the perfect
              moment—and watch your repeat business soar.
            </p>
            <ul className="mt-6 grid animate-rise gap-2 [animation-delay:180ms]">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3 font-medium">
                  {tickDk}
                  {b}
                </li>
              ))}
            </ul>
            <div className={`${ui.actions} mt-8 animate-rise [animation-delay:270ms]`}>
              <DemoLink className={`${ui.btnCopper} ${ui.stack} gap-2`}>
                See Marketing That Works
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </DemoLink>
            </div>
          </div>
          {/* The megaphone reaching its chosen customers, with the loyalty card */}
          <div className="mx-auto w-full max-w-[33rem]">
            <MarketingHeroArt />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-pad" aria-label="Marketing features">
        <ul className={`${ui.wrap} grid gap-4 md:grid-cols-2 md:gap-6`}>
          {features.map((f, i) => (
            <li key={f.title} {...ui.rv(i % 2)}>
              {/* The reveal and the hover lift both set `transition`, so they sit on separate elements. */}
              <div className={`${card} relative flex-col overflow-hidden p-6 sm:p-8`}>
                <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#DF9770,transparent)] opacity-0 transition-opacity duration-250 group-hover:opacity-100" />
                <div className="mb-5 flex items-start justify-between gap-4">
                  <f.icon className="size-14 text-h-text" delay={0.2 + (i % 2) * 0.12} />
                  <span className="rounded-full bg-copper-400/[.16] px-3 py-1 text-[.8125rem] font-semibold text-h-accent">
                    {f.tag}
                  </span>
                </div>
                <h2 className={ui.h3}>{f.title}</h2>
                <p className="mt-2 text-[.9375rem] text-h-muted">{f.text}</p>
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

      {/* Automation. home-dk equals the page background in dark mode, so the gradient keeps the band apart. */}
      <section className={`home-dk py-pad ${ui.heroBg}`} aria-labelledby="auto-h">
        <div className={ui.wrap}>
          <div {...ui.rv(0, "max-w-[60ch]")}>
            {dot}
            <h2 id="auto-h" className={ui.h2}>Marketing on Autopilot</h2>
            <p className="mt-4 text-[1.125rem] text-h-muted">
              Set it once, watch it work. Our smart automation and mobile tools handle the heavy lifting—so you can
              focus on growing your business.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {automation.map((a, i) => (
              // The first card is double width, which fills the grid: 12 cells for 11 cards
              <li key={a.title} {...ui.rv(i % 3, i === 0 ? "md:col-span-2" : "")}>
                <div className={`${card} gap-6 p-6 ${i === 0 ? "flex-col sm:flex-row sm:items-center sm:justify-between" : "flex-col gap-4"}`}>
                  <div className="flex flex-col gap-4">
                    <a.icon className="size-14 text-h-text" delay={0.2 + (i % 3) * 0.12} />
                    <h3 className={ui.h3}>{a.title}</h3>
                    <p className="max-w-[40ch] text-[.9375rem] text-h-muted">{a.text}</p>
                  </div>
                  {i === 0 && <Flow />}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mobile */}
      <section className="bg-h-surface2 py-pad" aria-labelledby="mobile-h">
        <div className={`${ui.wrap} grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20`}>
          <div {...ui.rv()}>
            {dot}
            <h2 id="mobile-h" className={ui.h2}>Built for How Customers Really Shop</h2>
            <p className="mt-4 text-h-muted">
              Your customers live on their phones. With push notifications, mobile alerts, and real-time offers across
              your app and website, you can reach them instantly—whether they&apos;re browsing at home or passing your
              storefront.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {mobile.map((m, i) => (
              <li key={m.title} {...ui.rv(i)}>
                <div className={`${card} flex-col gap-4 p-6`}>
                  <m.icon className="size-14 text-h-text" delay={0.2 + i * 0.12} />
                  <h3 className={ui.h3}>{m.title}</h3>
                  <p className="text-[.9375rem] text-h-muted">{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call to action */}
      <section className={`relative overflow-hidden py-pad text-white ${ui.ctaBg}`} aria-labelledby="cta-h">
        <Bloom cta />
        <div className={ui.wrap}>
          <div {...ui.rv(0, "relative max-w-[60ch]")}>
            <icons.ValuesIcon className="mb-4 size-16 text-white" delay={0.2} />
            <h2 id="cta-h" className={`${ui.heading} text-h2 font-normal`}>Ready to Build Real Loyalty?</h2>
            <p className="mt-3 text-[1.25rem] text-fog-200">
              300+ retailers use Bleaum to turn one-time buyers into regulars. See how it could work for you in a live
              demo.
            </p>
            <div className={`${ui.actions} mt-7`}>
              <DemoLink className={`${ui.btnCopper} ${ui.stack}`}>Schedule Your Personalized Demo</DemoLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
