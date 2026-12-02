import type { ComponentType } from "react"
import type { Metadata } from "next"
import { ArrowDownIcon } from "lucide-react"
import * as icons from "@/components/icons/product-icons"
import { ReferHeroArt } from "./_hero/refer-hero-art"
import { RevealOnScroll } from "@/components/views/home-client"
import ReferForm from "@/components/views/refer-form"
import * as ui from "@/components/views/home-ui"

export const metadata: Metadata = {
  title: "Refer a Business",
  description:
    "Refer a retailer to Bleaum and earn a referral bonus when they become a customer.",
  keywords: ["refer a business", "Bleaum referral bonus", "referral program"],
}

// Copy is unchanged from the old page. website-updates/refer.md #115 (one consistent offer) and #118 (legal review of
// the terms) wait on the business, so the offer lines and the fine print stay as they were; #116 and #117 are applied.
const steps: { icon: ComponentType<{ className?: string; delay?: number }>; title: string; text: string }[] = [
  {
    icon: icons.SopsIcon,
    title: "Complete the referral form",
    text: "We need a few basic details about the retail shop you refer to start the process.",
  },
  {
    icon: icons.PayoutIcon,
    title: "Get paid!",
    text: "If your referred account signs up for Bleaum within 90 days, we’ll deliver your payment when their shop rings in their first sale.",
  },
  {
    icon: icons.ReferIcon,
    title: "Keep spreading the word",
    text: "As long as you refer retailers that aren’t already in our system, you’ll continue to be eligible for more and more bonuses.",
  },
]

export default function ReferPage() {
  return (
    <div data-page="refer" className={ui.root}>
      <RevealOnScroll />

      {/* Hero */}
      <section className={`relative overflow-hidden text-white ${ui.heroBg}`} aria-labelledby="ref-h">
        {/* No Bloom here: the art prints the mark on its own floor */}
        <div className={`${ui.wrap} relative grid items-center gap-10 py-band lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <p className={`${ui.kicker} animate-rise text-copper-400`}>REFERRAL BONUS</p>
            <h1 id="ref-h" className={`${ui.h1} max-w-[20ch] animate-rise [animation-delay:60ms]`}>
              Get up to $500 to spread the word about Bleaum.
            </h1>
            <p className="mt-5 max-w-[52ch] animate-rise text-[1.125rem] text-fog-200 [animation-delay:150ms]">
              If you like Bleaum, tell a friend! You can earn cash for referring new retailers to Bleaum. Get $500 for
              every eligible Point of Sale referral and $200 for Ecommerce — complete the form to apply.
            </p>
            <div className={`${ui.actions} mt-8 animate-rise [animation-delay:240ms]`}>
              <a href="#how-it-works-section" className={`${ui.btnGhost} ${ui.stack} gap-2`}>
                How it works <ArrowDownIcon className="size-5" aria-hidden="true" />
              </a>
            </div>
          </div>
          {/* The referral going round: the invitation out to a friend's shop, the reward back */}
          <div className="mx-auto w-full max-w-[33rem]">
            <ReferHeroArt />
          </div>
        </div>
      </section>

      {/* Referral form */}
      <section className="py-pad" aria-label="Referral form">
        <div className={ui.wrap}>
          <div {...ui.rv(0, "mx-auto max-w-3xl")}>
            <ReferForm />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works-section" className="bg-h-surface2 py-pad" aria-labelledby="how-h">
        <div className={ui.wrap}>
          <div {...ui.rv(0, "max-w-[60ch]")}>
            <p className={`${ui.kicker} text-h-accent`}>HOW IT WORKS</p>
            <h2 id="how-h" className={ui.h2}>
              Refer a retail shop in minutes and get paid <br className="hidden sm:block" />
              after their first sale.
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
            {steps.map(({ icon: I, title, text }, i) => (
              <li key={title} {...ui.rv(i)}>
                <div className={`${ui.lift} group flex h-full flex-col gap-3 rounded-card border border-h-line bg-h-surface p-6`}>
                  <div className="flex items-center gap-4">
                    <I className="size-12 text-h-text" delay={0.2 + i * 0.12} />
                    <div>
                      <p className="text-[.8125rem] font-bold text-h-muted">{String(i + 1).padStart(2, "0")}</p>
                      <h3 className={ui.h3}>{title}</h3>
                    </div>
                  </div>
                  <p className="text-[.9375rem] text-h-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-3xl text-center text-[.8125rem] text-h-muted">
            Referral must be submitted through the online form here. Referred account must be a new lead/account in our
            system. Referred account must close within 90 days of referral submission. Retail shop owners or key
            decision-makers cannot refer their own shop. Payout in USD/CAD, dependent on referrer&apos;s local currency.
          </p>
        </div>
      </section>
    </div>
  )
}
