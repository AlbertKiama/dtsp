import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dtsp.co.ke"),
  title: {
    default: "Diamond Trail Security",
    template: "%s | Diamond Trail Security",
  },
  description:
    "Licensed security services across Kenya, including manned guarding, CCTV surveillance, mobile patrols, alarm response, and event security.",
  openGraph: {
    title: "Diamond Trail Security",
    description:
      "Licensed security services across Kenya, including manned guarding, CCTV surveillance, mobile patrols, alarm response, and event security.",
    url: "https://www.dtsp.co.ke",
    siteName: "Diamond Trail Security",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    site: "@dtspkenya",
    title: "Diamond Trail Security",
    description:
      "Licensed security services across Kenya, including manned guarding, CCTV surveillance, mobile patrols, alarm response, and event security.",
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
    shortcut: "/favicon.ico",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <Header />
        <main id="main-content" className="flex-1 pb-20 sm:pb-0">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
