import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

import "./globals.css";
import "./portfolio.css";
import "./v2.css";
import "./visual-redesign.css";
import "./interactive-field-lab.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "KAW. | Network Engineering & Infrastructure",
    template: "%s | KAW.",
  },
  description:
    "Personal portfolio and technical knowledge base focused on network engineering, network security, and infrastructure.",
  applicationName: "KAW.",
  keywords: [
    "Network Engineering",
    "Network Security",
    "Infrastructure",
    "Cisco",
    "Fortinet",
    "Palo Alto Networks",
    "Sangfor",
    "WatchGuard",
  ],
  openGraph: {
    type: "website",
    siteName: "KAW.",
    title: "KAW. | Network Engineering & Infrastructure",
    description:
      "Personal portfolio and technical knowledge base focused on network engineering, network security, and infrastructure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable + " " + geistMono.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
