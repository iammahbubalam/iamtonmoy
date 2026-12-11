import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PointerLight } from "@/components/pointer-light";
import { SmoothScroll } from "@/components/smooth-scroll";
import { education, intro, site } from "@/content/profile";
import { themeColors, themeScript } from "@/lib/theme";
import { introScript } from "@/lib/motion";
import "lenis/dist/lenis.css";
import "./globals.css";

const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

const title = `${site.name}: ${site.role.toLowerCase()}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: `${intro} Director of Agnos Limited, co-founder of ZenDevz and Goowali, co-first author at ACL 2026.`,
  authors: [{ name: site.fullName, url: site.url }],
  openGraph: { type: "profile", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  email: site.email,
  jobTitle: site.role,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education.school,
    address: {
      "@type": "PostalAddress",
      streetAddress: education.address.street,
      addressLocality: education.address.city,
      postalCode: education.address.postalCode,
      addressCountry: "BD",
    },
  },
  worksFor: [
    { "@type": "Organization", name: "Agnos Limited", url: site.agnos },
    { "@type": "Organization", name: "ZenDevz", url: site.zendevz },
    {
      "@type": "Organization",
      name: "Goowali",
      url: site.goowali,
      parentOrganization: { "@type": "Organization", name: "Agnos Limited", url: site.agnos },
    },
  ],
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the head script sets data-theme on <html> before React hydrates.
    <html lang="en" data-scroll-behavior="smooth" className={`${mona.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-svh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <PointerLight />
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
