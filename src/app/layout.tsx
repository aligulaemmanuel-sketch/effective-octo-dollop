import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import StructuredData from "@/components/StructuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuel-asuva-portfolio.onrender.com"),
  title: {
    default: "Emmanuel Asuva | Developer & Visual Storyteller",
    template: "%s | Emmanuel Asuva",
  },
  description: "Full-stack developer, AWS Cloud Practitioner, photographer and visual storyteller in Kenya.",
  alternates: { canonical: "/" },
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
  openGraph: {
    title: "Emmanuel Asuva | Developer & Visual Storyteller",
    description: "Web experiences, AWS cloud systems and visual stories for Kenyan businesses.",
    url: "/",
    type: "website",
    locale: "en_KE",
    siteName: "Emmanuel Asuva",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Emmanuel Asuva — software developer and visual storyteller in Kenya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emmanuel Asuva | Developer & Visual Storyteller",
    description: "Web experiences, AWS cloud systems and visual stories for Kenyan businesses.",
    images: ["/opengraph-image"],
  },
  verification: {
    google: "bt5OLEiJ6mQD-GP0hQq7e-6UW011QO-X9r-4HyK33Fw",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{__html: `(function(){try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t?t=== "dark":true)}catch(e){document.documentElement.classList.add("dark")}})()`}} />
      </head>
      <body className="min-h-full flex flex-col"><StructuredData />{children}<Analytics/><SpeedInsights/><GoogleAnalytics/></body>
    </html>
  );
}
