import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { Preloader } from "@/components/layout/Preloader";
import { preloaderBootScript } from "@/lib/intro";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

const seo = site.seo;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: seo.title, template: seo.titleTemplate },
  description: seo.description,
  keywords: [...seo.keywords],
  authors: [{ name: profile.fullName, url: profile.siteUrl }],
  creator: profile.fullName,
  applicationName: seo.title,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: profile.fullName,
    title: seo.title,
    description: seo.description,
    firstName: profile.name,
    lastName: profile.fullName.split(" ").slice(1).join(" "),
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#07070B",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Decides before first paint whether the intro overlay plays (see Preloader). */}
        <script dangerouslySetInnerHTML={{ __html: preloaderBootScript }} />
        <noscript>
          <style>{`#preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="bg-bg font-sans text-text antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
        >
          {site.skipLink}
        </a>
        <div aria-hidden="true" className="ambient" />
        <div aria-hidden="true" className="grain" />
        <Preloader />
        <ScrollProgress />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <CustomCursor />
      </body>
    </html>
  );
}
