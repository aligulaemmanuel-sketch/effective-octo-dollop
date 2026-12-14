import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";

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
  title: "Emmanuel Asuva | Developer & Visual Storyteller",
  description: "Full-stack developer, AWS Cloud Practitioner, photographer and visual storyteller in Kenya.",
  openGraph: {
    title: "Emmanuel Asuva | Developer & Visual Storyteller",
    description: "Web experiences, AWS cloud systems and visual stories for Kenyan businesses.",
    type: "website",
    locale: "en_KE",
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
      <body className="min-h-full flex flex-col">{children}<Analytics/><SpeedInsights/><GoogleAnalytics/></body>
    </html>
  );
}
