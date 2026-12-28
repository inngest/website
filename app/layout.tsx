import { Suspense } from "react";
import type { Metadata } from "next";

import Script from "next/script";
import { PageViews } from "@/components/InngestClientSDK";
import GoogleTagManger from "@/components/GoogleTagManager";
import { getFullURL } from "src/utils/social";

import "./globals.css";
import Analytics from "@/components/Analytics";
import AmplitudeWebExperiment from "@/components/AmplitudeWebExperiment";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inngest.com"),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Develop AI products at the speed of thought | Inngest",
    template: "%s | Inngest",
  },
  openGraph: {
    // We cannot dynamically set the image URL with the page title, so we use this default
    images: [getFullURL("/assets/homepage/open-graph-2026.png")],
  },
  icons: {
    icon: [
      {
        url: process.env.NEXT_PUBLIC_FAVICON
          ? `/${process.env.NEXT_PUBLIC_FAVICON}`
          : "/favicon-june-2025-light.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: process.env.NEXT_PUBLIC_FAVICON
          ? `/${process.env.NEXT_PUBLIC_FAVICON}`
          : "/favicon-june-2025-dark.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  verification: {
    other: {
      // Meta (Facebook/Instagram) domain verification for the Inngest business portfolio
      "facebook-domain-verification": "6wclm50824brwzlcdxwql59rrugkjz",
    },
  },
};

// Root layout is intentionally chrome-free: it only sets up <html>/<body>,
// fonts, and analytics. Page chrome is supplied per route group —
// redesigned (v1) pages self-shell via PageShell; legacy pages get their
// Header/Footer from app/(v0)/layout.tsx. Keeping this layout free of
// request-time APIs (e.g. headers()) lets static pages prerender.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* First in <head> so experiment variants apply before paint. */}
        <AmplitudeWebExperiment />
        <link
          rel="preconnect"
          href="https://fonts-cdn.inngest.com/"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="https://fonts-cdn.inngest.com/Circular/CircularXXWeb-Bold.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="https://fonts-cdn.inngest.com/Circular/CircularXXWeb-Regular.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/assets/v1/fonts/ABCWhyte-Regular.woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="https://fonts-cdn.inngest.com/fonts.css" />
        {/* Scroll-reveal animations (utils/v1/reveals.ts and friends) are
            server-rendered at their start state, opacity 0 and shifted
            down, and only animate in once JavaScript runs. Without
            JavaScript that hides most of a v1 page's copy, so show those
            elements in place instead. Scoped to <main> and to the
            translateY start state, so hover labels (translateX) and the
            header menus stay hidden. Has no effect when JavaScript is on. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>main [style*="opacity:0;transform:translateY("]{opacity:1!important;transform:none!important}</style>`,
          }}
        />
        <Script
          id="js-inngest-queue-init"
          async
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window._inngestQueue=[];if(typeof window.Inngest==="undefined"){window.Inngest={event:function(p){window._inngestQueue.push(p);}}}`,
          }}
        />
      </head>
      <body className="dark font-sans text-basis">
        {children}

        <Suspense>
          <PageViews />
          <GoogleTagManger />
          <Analytics />
        </Suspense>
        {/* Vercel Web Analytics: cookieless, aggregate page views. Runs for
            every visitor (no consent needed), so we keep a full traffic
            trend even when visitors decline analytics cookies. */}
        <VercelAnalytics />
      </body>
    </html>
  );
}
