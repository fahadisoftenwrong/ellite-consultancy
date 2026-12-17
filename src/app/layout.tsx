import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site";
import { getOrganizationSchema, getLocalBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default:
      "ELLITE Consultancy | NABH Accreditation Consultants & Outsourced Quality Department in India",
    template: "%s | ELLITE Consultancy",
  },
  description:
    "ELLITE Consultancy helps hospitals, nursing homes, dental & eye clinics, and diagnostic labs across India achieve NABH & NABL accreditation and sustain quality through an Outsourced Quality Department.",
  keywords: [
    "NABH Accreditation Consultants in India",
    "NABH Consultancy for Hospitals",
    "NABH Consultants in Mumbai",
    "Outsourced Quality Department for Hospitals",
    "Hospital Quality Management Services",
    "NABH Documentation and Training",
    "NABL ISO 15189 Consultancy",
    "CGHS Cashless Empanelment Consultants",
  ],
  authors: [{ name: SITE_CONFIG.consultant.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    ...(SITE_CONFIG.analytics.gscVerification
      ? { google: SITE_CONFIG.analytics.gscVerification }
      : {}),
    ...(SITE_CONFIG.analytics.bingVerification
      ? { other: { "msvalidate.01": SITE_CONFIG.analytics.bingVerification } }
      : {}),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title:
      "ELLITE Consultancy | NABH Accreditation & Hospital Quality Management",
    description:
      "Practical, implementation-oriented NABH accreditation consultancy, Outsourced Quality Department, documentation, and hospital staff training across Mumbai and India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={[getOrganizationSchema(), getLocalBusinessSchema()]} />
        <AnalyticsScripts />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
