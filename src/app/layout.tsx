import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/contexts/theme-provider";
import { SiteHeader, SiteFooter } from "@/components/site/site-chrome";
import { Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import Script from 'next/script';
import AnalyticsTracker from "@/components/site/AnalyticsTracker";
import ScrollToTop from "@/components/site/ScrollToTop";
import { GA_TRACKING_ID } from "@/lib/analytics";
import { JsonLd } from "@/components/site/json-ld";
import { footer } from "@/components/views/home-content";
import { SITE_URL } from "@/lib/site";

const sansFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
  weight: "400",
});

const description =
  "Bleaum is your business in a box: POS, invoicing, inventory, ordering, delivery and AI on one real-time platform.";

export const metadata: Metadata = {
  title: {
    template: '%s | Bleaum',
    default: 'Bleaum | Your business in a box',
  },
  metadataBase: new URL(SITE_URL),
  description,
  keywords: ["Bleaum", "business in a box", "point of sale", "POS system", "invoicing", "inventory management", "ordering", "delivery", "AI"],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // "./" makes every page its own canonical URL, so ?utm_ and other query variants fold into one.
  alternates: { canonical: "./" },
  // Each page's own title and description fill the share card; the image is app/opengraph-image.jpg.
  openGraph: { type: "website", siteName: "Bleaum", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Bleaum",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      description,
      sameAs: footer.social.map((s) => s.href),
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Bleaum", url: SITE_URL, publisher: { "@id": `${SITE_URL}/#organization` } },
  ],
};

export const viewport: Viewport = {
  themeColor: "#020917",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // console.log('Environment variables loaded:', process.env);

  return (
    <html lang="en" suppressHydrationWarning className="dark motion-safe:scroll-smooth">
      <body className={sansFont.className + " bg-[#020917] min-h-screen flex flex-col"}>
        <JsonLd data={siteJsonLd} />
        <ThemeProvider
          attribute="class"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SiteHeader />
          <main id="main" className="sm:container mx-auto w-[90vw] h-auto scroll-smooth">
            {children}
          </main>
          <SiteFooter />
          <AnalyticsTracker />
          <ScrollToTop />
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
          />
          <Script
            id="gtag-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_TRACKING_ID}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
