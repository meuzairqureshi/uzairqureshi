import type { Metadata, Viewport } from "next";
import "./globals.css";
import Backdrop from "@/components/ui/Backdrop";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Uzair Qureshi — Domain Investor, Web Developer & Digital Entrepreneur",
    template: "%s | Uzair Qureshi",
  },
  description:
    "Who is Uzair Qureshi? A Pakistan-based domain investor, web developer, digital entrepreneur, and Co-Founder of PDFConverter.io, working with clients across 20+ countries since 2020.",
  keywords: [
    "Uzair Qureshi",
    "who is Uzair Qureshi",
    "Uzair Qureshi domain investor",
    "Uzair Qureshi PDFConverter.io",
    "Uzair Qureshi Co-Founder",
    "meuzairqureshi",
    "domain investor",
    "premium domain names",
    "web developer Pakistan",
    "digital entrepreneur",
    "Next.js developer",
    "UI UX designer",
    "PDFConverter.io",
    "buy premium domains",
    "freelance web developer",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title:
      "Uzair Qureshi — Domain Investor, Web Developer & Digital Entrepreneur",
    description:
      "Uzair Qureshi is a domain investor, web developer, digital entrepreneur, and Co-Founder of PDFConverter.io. Clients across 20+ countries since 2020.",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Uzair Qureshi — Domain Investor, Web Developer & Digital Entrepreneur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Uzair Qureshi — Domain Investor, Web Developer & Digital Entrepreneur",
    description:
      "Uzair Qureshi — domain investor, web developer, digital entrepreneur, and Co-Founder of PDFConverter.io.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
  other: {
    // helps search engines and AI assistants attribute the page to a person
    "profile:first_name": "Uzair",
    "profile:last_name": "Qureshi",
    "profile:username": site.username,
  },
};

export const viewport: Viewport = {
  themeColor: "#04060D",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          // structured data for Person, WebSite and ProfessionalService
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-electric-500 focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
        >
          Skip to content
        </a>

        <Backdrop />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
