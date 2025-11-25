import type React from "react"
import type { Metadata } from "next"
import { Great_Vibes, Inter, Imperial_Script } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navbar } from "@/components/navbar"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-serif" })
const imperialScript = Imperial_Script({ subsets: ["latin"], weight: "400", variable: "--font-imperial-script" })

export const metadata: Metadata = {
  title: "Rina & Ryan - Wedding Invitation",
  description:
    "Celebrate the wedding of Rina and Ryan on May 16, 2026 at the Minor Basilica & Diocesan Shrine Parish of St. Paul of the Cross in Marikina City. RSVP, explore their love story, view the gallery, and send your wishes.",
  keywords:
    "Rina Ryan wedding, Marikina wedding, Minor Basilica St. Paul of the Cross, basilica wedding, blush and sage wedding, RSVP, wedding gallery, message wall, love story, #RinaAndRyan2026",
  authors: [
    { name: "Rina" },
    { name: "Ryan" },
  ],
  creator: "Rina & Ryan",
  publisher: "Rina & Ryan",
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
  metadataBase: new URL("https://rina-and-ryan-invitation.vercel.app/"),
  alternates: {
    canonical: "https://rina-and-ryan-invitation.vercel.app/",
  },
  icons: {
    icon: [
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon_io/favicon.ico",
    apple: "/favicon_io/apple-touch-icon.png",
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/favicon_io/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/favicon_io/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/favicon_io/site.webmanifest",
  openGraph: {
    title: "Rina & Ryan | May 16, 2026",
    description:
      "Celebrate the union of Rina & Ryan on May 16, 2026 at the Minor Basilica & Diocesan Shrine Parish of St. Paul of the Cross in Marikina City. Discover their love story, RSVP, view the gallery, and share your wishes!",
    url: "https://rina-and-ryan-invitation.vercel.app/",
    siteName: "Rina and Ryan Wedding",
    locale: "en_PH",
    type: "website",
    images: [
      {
        url: "https://rina-and-ryan-invitation.vercel.app/desktop-background/couple (1).jpeg",
        width: 1200,
        height: 630,
        alt: "Rina & Ryan Wedding Invitation - May 16, 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rina & Ryan Wedding Invitation",
    description:
      "You're invited to the wedding of Rina & Ryan on May 16, 2026. RSVP, explore the gallery, and leave a message! #RinaAndRyan2026",
    images: ["https://rina-and-ryan-invitation.vercel.app/desktop-background/couple (1).jpeg"],
    creator: "@rinaandryan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification",
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Event",
      name: "Rina & Ryan Wedding",
      startDate: "2026-05-16T15:00:00+08:00",
      endDate: "2026-05-16T22:00:00+08:00",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: [
        {
          "@type": "Place",
          name: "Minor Basilica & Diocesan Shrine Parish of St. Paul of the Cross",
          address: {
            "@type": "PostalAddress",
            streetAddress: "SSS Village",
            addressLocality: "Marikina City",
            addressCountry: "PH",
          },
        },
      ],
      image: ["https://rina-and-ryan-invitation.vercel.app/desktop-background/couple (1).jpeg"],
      description:
        "You're invited to the wedding of Rina & Ryan on May 16, 2026 at the Minor Basilica & Diocesan Shrine Parish of St. Paul of the Cross in Marikina City. RSVP, read their love story, view the gallery, and leave a message for the couple.",
      organizer: {
        "@type": "Person",
        name: "Rina & Ryan",
      },
      offers: {
        "@type": "Offer",
        url: "https://rina-and-ryan-invitation.vercel.app/",
        availability: "https://schema.org/InStock",
        price: "0",
        priceCurrency: "PHP",
      },
      eventHashtag: "#RinaAndRyan2026",
    }),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#364E3E" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lavishly+Yours&display=swap" rel="stylesheet" />
        <link rel="preload" as="image" href="/mobile-background/DSCF2614-min.jpg" media="(max-width: 767px)" />
        <link rel="preload" as="image" href="/desktop-background/DSCF2444-min.jpg" media="(min-width: 768px)" />
      </head>
      <body className={`${inter.variable} ${greatVibes.variable} ${imperialScript.variable} font-inter antialiased text-foreground`}>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
