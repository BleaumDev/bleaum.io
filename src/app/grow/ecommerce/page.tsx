import type { ComponentType } from "react"
import type { Metadata } from "next"
import {
  ArrowRightIcon,
  CheckIcon,
  // QuoteIcon, REVIEWS HIDDEN (website-updates/all-pages.md #15)
  XIcon,
} from "lucide-react"
import * as icons from "@/components/icons/product-icons"
import { Bloom } from "@/components/views/bloom"
import { EcommerceHeroArt } from "./_hero/ecommerce-hero-art"
import EcommerceForm from "@/components/views/ecommerce-form"
import { RevealOnScroll } from "@/components/views/home-client"
import * as ui from "@/components/views/home-ui"

export const metadata: Metadata = {
  title: "Ecommerce",
  description:
    "Branded web storefronts and mobile apps that sync with your POS, inventory and delivery in real time.",
  keywords: ["retail ecommerce", "branded web storefront", "mobile app", "POS-synced online store"],
}

type Icon = ComponentType<{ className?: string; delay?: number }>

// Copy is unchanged from the old page. website-updates/ecommerce.md #40, #41, #42 and #45 are already applied,
// and the retired sections (Secure & Compliant, Who Uses Bleaum, the 40% retention claim) stay out.
// The testimonials still wait on written permission (#44, all-pages #15).
const features: { icon: Icon; title: string; text: string; quote: string }[] = [
  {
    icon: icons.SearchIcon,
    title: "SEO-Native Web & Mobile Storefronts",
    text: "No iFrames. No embeds. Just your brand, your domain, and full search visibility. Unlike competitors who use embedded storefronts that can't be crawled by Google, Bleaum provides a fully native, SEO-optimized web portal.",
    quote: "Our products actually show up in Google searches now.",
  },
  {
    icon: icons.PosIcon,
    title: "Real-Time POS Integration",
    text: "No bridges. No manual syncing. Every eCommerce order automatically syncs with inventory, delivery dispatch, state compliance reporting, and payments.",
    quote: "Everything just works together. No more double-entry.",
  },
  {
    icon: icons.StoreIcon,
    title: "Branded Mobile Apps Included",
    text: "White-labeled iOS & Android apps under your brand. Fast-loading, mobile-optimized storefront with real-time inventory sync.",
    quote: "Our customers love having our own app.",
  },
  {
    icon: icons.MarketingIcon,
    title: "Built-In Loyalty & Engagement",
    text: "QR code rewards, tiered loyalty programs, BOGOs, bundles, push notifications, and referral tracking — all in one system.",
    quote: "The loyalty features keep our customers coming back.",
  },
]

const compare: { icon: Icon; feature: string; bleaum: string; other: string }[] = [
  { icon: icons.SearchIcon, feature: "SEO-friendly native web store", bleaum: "Yes — Google-crawlable", other: "Embedded storefronts only" },
  { icon: icons.StoreIcon, feature: "Fully branded mobile app", bleaum: "iOS & Android included", other: "Often unavailable" },
  { icon: icons.IntegrationsIcon, feature: "POS, delivery & payment integration", bleaum: "Native and automatic", other: "Fragmented integrations" },
  { icon: icons.MarketingIcon, feature: "Loyalty, QR rewards, referrals", bleaum: "Built into system", other: "Requires external tools" },
  { icon: icons.StateSyncIcon, feature: "Real-time inventory sync", bleaum: "Instant with POS", other: "Often delayed or partial" },
]

const tools: { icon: Icon; text: string }[] = [
  { icon: icons.AllProductsIcon, text: "Choose which products/categories to show" },
  { icon: icons.RegulatedIcon, text: "Restrict by inventory, license, or region" },
  { icon: icons.BannerIcon, text: "Set custom banners and upsell logic" },
  { icon: icons.DeliveryIcon, text: "Manage delivery zones and fees" },
  { icon: icons.PaymentsIcon, text: "Control payment options" },
  { icon: icons.PosIcon, text: "All managed from your POS backend" },
]

const insights: { icon: Icon; text: string }[] = [
  { icon: icons.OneSystemIcon, text: "Breakdown by channel (POS, web, app, delivery)" },
  { icon: icons.MarketingIcon, text: "Loyalty and promo usage analytics" },
  { icon: icons.DeliveryIcon, text: "Fulfillment performance and delivery metrics" },
  { icon: icons.CustomerAssistantIcon, text: "Customer behavior and order frequency" },
  { icon: icons.CartIcon, text: "Abandoned cart insights with follow-up tools" },
  { icon: icons.ReportingIcon, text: "Real-time inventory and sales reporting" },
]

const integrations = ["QuickBooks (coming soon)", "Custom API Access"]

const scale: { icon: Icon; text: string }[] = [
  { icon: icons.SearchIcon, text: "SEO-native eCommerce" },
  { icon: icons.StoreIcon, text: "Branded apps and storefront" },
  { icon: icons.DeliveryIcon, text: "Delivery, loyalty, and payments built in" },
  { icon: icons.StateSyncIcon, text: "Real-time POS sync" },
]

/* REVIEWS HIDDEN (website-updates/all-pages.md #15)
const testimonials = [
  {
    quote: "Our products actually show up in Google searches now. The SEO-native storefront was a game changer.",
    author: "Casey, Oklahoma",
    company: "Trading Post",
  },
  {
    quote: "Having our own branded app made us feel like a real tech company. Customers love it.",
    author: "Abigail, California",
    company: "Park Social",
  },
  { quote: "Everything syncs perfectly with our POS.", author: "AJ, Oklahoma", company: "Happy Root" },
  {
    quote: "Real-time inventory sync means no more overselling online. It just works.",
    author: "Will, Oklahoma",
    company: "Gold Leaf",
  },
]
 */
const tick = <CheckIcon className="mt-1 size-4 shrink-0 text-h-accent" aria-hidden="true" />
const dot = <span className={ui.dotmark} aria-hidden="true" />
const card = `${ui.lift} group flex h-full rounded-card border border-h-line bg-h-surface`

export default function EcommercePage() {
  return (
    <div data-page="ecommerce" className={ui.root}>
      <RevealOnScroll />

      {/* Hero */}
      <section className={`relative overflow-hidden text-white ${ui.heroBg}`} aria-labelledby="ecom-h">
        <Bloom />
        <div className={`${ui.wrap} relative grid items-center gap-10 py-band lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <h1 id="ecom-h" className={`${ui.h1} max-w-[16ch] animate-rise`}>
              One platform. Your brand. <span className="whitespace-nowrap">End-to-end</span> control.
            </h1>
            <p className="mt-5 max-w-[52ch] animate-rise text-[1.125rem] text-fog-200 [animation-delay:90ms]">
              Launch your own fully branded eCommerce experience — with a native web portal and mobile app that connect
              directly to your POS, last-mile delivery, loyalty, and payments system. Built to convert, designed to
              scale, and ready to rank on Google.
            </p>
            <div className={`${ui.actions} mt-8 animate-rise [animation-delay:180ms]`}>
              <a href="#talk" className={`${ui.btnCopper} ${ui.stack} gap-2`}>
                Get My Branded Store
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          {/* The web store and the branded app, wired to POS, payments and delivery */}
          <div className="mx-auto w-full max-w-[33rem]">
            <EcommerceHeroArt />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-pad" aria-label="Storefront features">
        <ul className={`${ui.wrap} grid gap-4 md:grid-cols-2 md:gap-6`}>
          {features.map((f, i) => (
            <li key={f.title} {...ui.rv(i % 2)}>
              {/* The reveal and the hover lift both set `transition`, so they sit on separate elements. */}
              <div className={`${card} flex-col p-6 sm:p-8`}>
                <f.icon className="mb-5 size-14 text-h-text" delay={0.2 + (i % 2) * 0.12} />
                <h2 className={ui.h3}>{f.title}</h2>
                <p className="mt-2 text-[.9375rem] text-h-muted">{f.text}</p>
                <div className="mt-auto pt-6">
                  <p className="border-l-2 border-copper-400 pl-4 font-display text-[1rem] font-medium leading-[1.5]">
                    &ldquo;{f.quote}&rdquo;
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Comparison */}
      <section className="bg-h-surface2 py-pad" aria-labelledby="compare-h">
        <div className={ui.wrap}>
          <div {...ui.rv()}>
            {dot}
            <h2 id="compare-h" className={ui.h2}>Why Bleaum eCommerce Stands Out</h2>
          </div>
          <div {...ui.rv(1, "mt-8 overflow-x-auto rounded-card border border-h-line bg-h-surface")}>
            <table className="w-full border-collapse text-left text-[.9375rem] max-sm:block sm:min-w-[34rem]">
              <thead className="max-sm:block">
                <tr className={`${ui.label} text-[.875rem] text-h-muted max-sm:grid max-sm:grid-cols-2`}>
                  <th scope="col" className="px-5 py-4 font-medium max-sm:sr-only">Feature</th>
                  <th scope="col" className="bg-copper-400/[.14] px-5 py-4 font-semibold text-h-accent">Bleaum</th>
                  <th scope="col" className="px-5 py-4 font-medium">Most Competitors</th>
                </tr>
              </thead>
              {/* On phones each row stacks: the feature name over the two answers. */}
              <tbody className="max-sm:block">
                {compare.map((row, i) => (
                  <tr key={row.feature} className="group border-t border-h-line max-sm:grid max-sm:grid-cols-2">
                    <th scope="row" className="px-5 py-3 font-medium max-sm:col-span-2">
                      <span className="flex items-center gap-4">
                        <row.icon className="size-10 text-h-text" delay={0.2 + i * 0.1} />
                        {row.feature}
                      </span>
                    </th>
                    <td className="bg-copper-400/[.07] px-5 py-4 font-semibold text-h-accent">
                      <span className="flex gap-2">
                        {tick}
                        {row.bleaum}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-h-muted">
                      <span className="flex gap-2">
                        <XIcon className="mt-1 size-4 shrink-0 opacity-50" aria-hidden="true" />
                        {row.other}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-pad" aria-labelledby="tools-h">
        <div className={ui.wrap}>
          <div {...ui.rv()}>
            {dot}
            <h2 id="tools-h" className={ui.h2}>Flexible &amp; Customizable eCommerce Tools</h2>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t, i) => (
              <li key={t.text} {...ui.rv(i % 3)}>
                <div className={`${card} flex-col gap-4 p-6`}>
                  <t.icon className="size-14 text-h-text" delay={0.2 + (i % 3) * 0.12} />
                  <h3 className="max-w-[24ch] font-display text-[1.0625rem] font-medium leading-snug">{t.text}</h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Insights */}
      {/* home-dk equals the page background in dark mode, so the gradient keeps the band apart from its neighbours */}
      <section className={`home-dk py-pad ${ui.heroBg}`} aria-labelledby="insights-h">
        <div className={`${ui.wrap} grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14`}>
          <div {...ui.rv()}>
            <icons.InsightsAssistantIcon className="mb-4 size-16 text-h-text" delay={0.2} />
            <h2 id="insights-h" className={ui.h2}>Real Insights, Real Time</h2>
            <p className="mt-4 max-w-[44ch] text-h-muted">All data lives in one place, so you can act fast.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {insights.map((t, i) => (
              <li key={t.text} {...ui.rv(i % 2)}>
                <div className={`${card} items-center gap-4 p-4`}>
                  <t.icon className="size-12 text-h-text" delay={0.2 + (i % 2) * 0.12} />
                  <span className="font-display text-[1rem] font-medium leading-snug">{t.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Integrations */}
      <section className="bg-h-surface2 py-band" aria-labelledby="integrations-h">
        <div className={`${ui.wrap} flex flex-wrap items-center justify-between gap-x-12 gap-y-6`}>
          <div {...ui.rv(0, "flex items-center gap-5")}>
            <icons.IntegrationsIcon className="size-14 text-h-text" delay={0.2} />
            <h2 id="integrations-h" className={ui.h2}>Integrations That Just Work</h2>
          </div>
          <ul className="flex flex-wrap gap-3">
            {integrations.map((t, i) => (
              <li
                key={t}
                {...ui.rv(i, "flex items-center gap-2.5 rounded-full border border-h-line bg-h-surface px-5 py-2.5 font-medium")}
              >
                <span className="size-2 rounded-full bg-copper-400" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Scale */}
      <section className="py-pad" aria-labelledby="scale-h">
        <div className={ui.wrap}>
          <div {...ui.rv(0, "max-w-[64ch]")}>
            {dot}
            <h2 id="scale-h" className={ui.h2}>Ready to Scale?</h2>
            <p className="mt-4 font-display text-quote font-medium leading-[1.4] text-h-accent">
              With Bleaum, you get more than a website — you get a fully integrated retail engine.
            </p>
            <p className="mt-3 max-w-[56ch] text-h-muted">
              SEO-native eCommerce, branded apps, delivery, loyalty, and payments — all built in. No third-party
              patchwork.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scale.map((t, i) => (
              <li key={t.text} {...ui.rv(i)}>
                <div className={`${card} flex-col gap-4 p-6`}>
                  <t.icon className="size-14 text-h-text" delay={0.2 + i * 0.12} />
                  <span className={ui.h3}>{t.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REVIEWS HIDDEN (website-updates/all-pages.md #15)
      <section className="bg-h-surface2 py-pad" aria-labelledby="customers-h">
        <div className={ui.wrap}>
          <div {...ui.rv()}>
            {dot}
            <h2 id="customers-h" className={ui.h2}>What Real Customers Say</h2>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <li key={t.author} {...ui.rv(i, "flex")}>
                <figure className={`${ui.lift} flex w-full flex-col rounded-card border border-h-line bg-h-surface p-6`}>
                  <QuoteIcon className="size-7 text-copper-400" aria-hidden="true" />
                  <blockquote className="mt-4 font-display text-[1.0625rem] font-medium leading-[1.5]">
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-6">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-copper-400 font-display text-[.875rem] font-semibold leading-[normal] text-navy-900"
                      aria-hidden="true"
                    >
                      {t.author[0]}
                    </span>
                    <div>
                      <b className={`${ui.label} block`}>{t.author}</b>
                      <span className="text-[.9375rem] text-h-accent">{t.company}</span>
                    </div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section> */}

      {/* Talk to us */}
      <section id="talk" className={`relative scroll-mt-16 overflow-hidden py-pad text-white ${ui.ctaBg}`} aria-labelledby="talk-h">
        <Bloom cta />
        <div className={`${ui.wrap} relative grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14`}>
          <div {...ui.rv()}>
            <icons.SupportIcon className="mb-4 size-16 text-white" delay={0.2} />
            <h2 id="talk-h" className={`${ui.heading} text-h2 font-normal`}>Talk to an Integration Specialist</h2>
            <p className="mt-3 max-w-[40ch] text-[1.125rem] text-fog-200">
              Ready to launch your branded eCommerce experience? Let&apos;s make it happen.
            </p>
          </div>
          {/* home-dk keeps the form on the dark theme tokens in light mode too */}
          <div {...ui.rv(1, "home-dk rounded-card border border-h-line p-6 sm:p-8")}>
            <EcommerceForm />
          </div>
        </div>
      </section>
    </div>
  )
}
