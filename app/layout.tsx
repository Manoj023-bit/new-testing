import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AnimatedHeader from "../components/AnimatedHeader/AnimatedHeader";
import SEOScripts from "@/components/SEOScripts";
import ThreeDBackground from "@/components/Sections/ThreeDBackground";
import LiveChat from "@/components/Sections/LiveChat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Mitgub - Build Your Website | Web Design & Development Agency",
  description: "Professional web design and development services. Custom animated websites that convert. Build your website with our expert team serving clients worldwide.",
  keywords: "build my website, web design, web development, custom website builder, animated website design, responsive web design, web designer, web developer",
  authors: [{ name: "Mitgub" }],
  creator: "Mitgub",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mitgub.com",
    title: "Mitgub - Build Your Website | Web Design & Development",
    description: "Professional web design and development. Custom websites that convert. Serving clients worldwide.",
    images: [
      {
        url: "https://mitgub.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mitgub - Web Design & Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitgub - Build Your Website",
    description: "Professional web design and development services",
    images: ["https://mitgub.com/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://mitgub.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://mitgub.com" />
        <link rel="alternate" hrefLang="en-US" href="https://mitgub.com" />
        <link rel="alternate" hrefLang="en-GB" href="https://mitgub.com" />
        <link rel="alternate" hrefLang="en-CA" href="https://mitgub.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta charSet="utf-8" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SEOScripts />
        <ThreeDBackground />
        <AnimatedHeader />
        <LiveChat />
        {children}
      </body>
    </html>
  );
}
