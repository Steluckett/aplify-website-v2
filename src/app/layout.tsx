import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import {
  generateMetadata,
  generateViewport,
} from "@/utils/seo/generate-page-metadata";
import { getSiteStructuredData } from "@/utils/seo/structured-data";

import { ReducedMotion } from "@/components/common/reduced-motion";
import { getServerEnv } from "@/env";
import { ScrollLayout } from "@/layouts/scroll-layout";
import { Arrival } from "@/views/crisp/arrival";
import { Consent } from "@/views/crisp/consent";

import "@/app/globals.css";

/** The one face, shared with the dashboard — the same self-hosted files the
 *  product ships, so a screenshot of the app and the page around it are set in
 *  the same type. One file carries weights 100–900 AND the optical-size axis,
 *  which is what makes large headings take Inter's Display cuts automatically;
 *  there is no separate display family to ask for. */
const inter = localFont({
  src: [
    { path: "./fonts/inter-var.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-var-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
});

/* Search Console can be verified by a tag in the page (set
   `GOOGLE_SITE_VERIFICATION`) or by a DNS record, which needs nothing here. */
const verification = getServerEnv().GOOGLE_SITE_VERIFICATION;
export const metadata: Metadata = {
  ...generateMetadata(),
  ...(verification ? { verification: { google: verification } } : {}),
};
export const viewport: Viewport = generateViewport();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* The font variable goes on <html>, not <body>: globals.css resolves
       --raw-font-sans at :root, and a custom property declared on <body>
       is not in scope there. */
    <html lang="en-GB" className={inter.variable}>
      <body className="ground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getSiteStructuredData()),
          }}
        />
        <ScrollLayout>
          <ReducedMotion />
          {children}
          {/* Google Analytics and the question that comes first. Draws
              nothing, loads nothing and sets no cookie unless
              `NEXT_PUBLIC_GA_ID` is set (see `/cookies`). */}
          <Arrival />
          <Consent />
        </ScrollLayout>
      </body>
    </html>
  );
}
