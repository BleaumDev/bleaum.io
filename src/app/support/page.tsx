import type { Metadata } from "next"
import { ArrowUpRightIcon } from "lucide-react"
import * as icons from "@/components/icons/product-icons"
import { RevealOnScroll } from "@/components/views/home-client"
import * as ui from "@/components/views/home-ui"
import { SupportHeroArt } from "./_hero/support-hero-art"

export const metadata: Metadata = {
  title: "Support",
  description:
    "Contact the Bleaum support team by phone or email, and see support hours.",
  keywords: ["Bleaum support", "customer support", "support hours", "contact Bleaum"],
}

type Option = { icon: typeof icons.CallIcon; title: string; description: string; href: string }

// Copy, hours and contact details are unchanged from the old page. website-updates/support.md #109 also asks for chat
// and a help center link; both wait on the business (no chat tool is live, and the link text is not set), so neither
// is added. The phone number is the old page's placeholder (555-1234) and stays until the real one is confirmed;
// the old page's commented-out emergency phone line stays out.
const options: Option[] = [
  { icon: icons.CallIcon, title: "Call us", description: "Speak directly with our support team", href: "tel:+18005551234" },
  { icon: icons.EmailIcon, title: "Email us", description: "Send us a detailed message", href: "mailto:comms@bleaum.io" },
]

const hours = [
  ["Monday - Friday:", "9:00 AM - 5:00 PM EST"],
  ["Saturday:", "09:00 AM - 2:00 PM EST"],
  ["Sunday:", "09:00 AM - 2:00 PM EST"],
]

export default function SupportPage() {
  return (
    <div data-page="support" className={ui.root}>
      <RevealOnScroll />

      {/* Hero */}
      <section className={`relative overflow-hidden text-white ${ui.heroBg}`} aria-labelledby="sup-h">
        <div className={`${ui.wrap} relative grid items-center gap-10 py-band lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <h1 id="sup-h" className={`${ui.h1} max-w-[16ch] animate-rise`}>
              Connect with Bleaum Support
            </h1>
            <p className="mt-5 max-w-[52ch] animate-rise text-[1.125rem] text-fog-200 [animation-delay:90ms]">
              Choose your preferred way to get in touch with our support team. We&apos;re here to help!
            </p>
          </div>
          {/* A call and an email reaching support, and being answered */}
          <div className="mx-auto w-full max-w-[33rem]">
            <SupportHeroArt />
          </div>
        </div>
      </section>

      {/* Ways to reach us */}
      <section className="py-pad" aria-label="Contact options">
        <div className={ui.wrap}>
          <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2 sm:gap-6">
            {options.map(({ icon: I, title, description, href }, i) => (
              <li key={title} {...ui.rv(i)}>
                <a
                  href={href}
                  className={`${ui.lift} group flex h-full min-h-[13rem] flex-col rounded-card border border-h-line bg-h-surface p-6`}
                >
                  <span className="flex items-start justify-between">
                    <I className="size-14 text-h-text" delay={0.2 + i * 0.12} />
                    <ArrowUpRightIcon
                      className="size-5 text-h-muted transition-[transform,color] duration-250 ease-soft group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-h-accent"
                      aria-hidden="true"
                    />
                  </span>
                  <h2 className={`${ui.h3} mt-auto pt-8`}>{title}</h2>
                  <p className="mt-1 text-[.9375rem] text-h-muted">{description}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Support hours */}
      <section className="bg-h-surface2 py-pad" aria-labelledby="hours-h">
        <div className={ui.wrap}>
          <h2 id="hours-h" {...ui.rv(0, ui.h2)}>Support Hours</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
            <div {...ui.rv(0, "rounded-card border border-h-line bg-h-surface p-6 sm:p-8")}>
              <h3 className={ui.h3}>Customer Support</h3>
              <dl className="mt-4 divide-y divide-h-line">
                {hours.map(([day, time]) => (
                  <div key={day} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3 first:pt-0 last:pb-0">
                    <dt className="font-medium">{day}</dt>
                    <dd className="text-h-muted">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div {...ui.rv(1, `home-dk relative overflow-hidden rounded-card border border-h-line p-6 sm:p-8`)}>
              <h3 className={`${ui.h3} flex items-center gap-3`}>
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-copper-400 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-copper-400" />
                </span>
                Emergency Support
              </h3>
              <p className="mt-4 text-h-muted">Available 24/7 for critical system issues</p>
              <p className="mt-3 text-h-muted">
                Email:{" "}
                <a href="mailto:comms@bleaum.io" className="font-medium text-h-accent underline underline-offset-4">
                  comms@bleaum.io
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
