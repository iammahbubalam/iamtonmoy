import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import { Footer } from "@/components/footer";
import { person, siteUrl } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  display: "swap",
  preload: false,
});

const title = "Mahbub Alam: engineer, founder, AI researcher";
const description =
  "I design distributed backends, operate the cloud infrastructure beneath them, and publish AI research. Co-founder of ZenDevz, founder of Agnos Limited, co-first author at ACL 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Mahbub Alam" },
  description,
  authors: [{ name: person.name, url: siteUrl }],
  openGraph: {
    type: "profile",
    title,
    description,
    siteName: "Mahbub Alam",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@iammahbubalam",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#bbbcc0" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  alternateName: person.shortName,
  url: siteUrl,
  email: person.email,
  jobTitle: "Software engineer, founder, and AI researcher",
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "United International University" },
  worksFor: [
    { "@type": "Organization", name: "ZenDevz", url: person.zendevz },
    { "@type": "Organization", name: "Agnos Limited", url: person.agnos },
  ],
  sameAs: person.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${martian.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
