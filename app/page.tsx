import type { Metadata } from "next";
import { OrganizationSchema, LocalBusinessSchema, SiteNavigationSchema, WebsiteSchema } from "@/components/seo";
import { IndexHero } from "@/components/home/IndexHero";
import { IndexStats } from "@/components/home/IndexStats";
import { IndexServices } from "@/components/home/IndexServices";
import { IndexTrust } from "@/components/home/IndexTrust";
import { IndexCta } from "@/components/home/IndexCta";

export const metadata: Metadata = {
  title: "Professional Security Services in Kenya",
  description:
    "Diamond Trail Security provides professional manned guarding, mobile patrols, alarm response, CCTV surveillance, and event security services across Kenya. 3+ years of trusted operations nationwide.",
  openGraph: {
    title: "Professional Security Services in Kenya",
    description:
      "Diamond Trail Security provides professional manned guarding, mobile patrols, alarm response, CCTV surveillance, and event security services across Kenya. 3+ years of trusted operations nationwide.",
    url: "https://www.dtsp.co.ke/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Security Services in Kenya",
    description:
      "Diamond Trail Security provides professional manned guarding, mobile patrols, alarm response, CCTV surveillance, and event security services across Kenya. 3+ years of trusted operations nationwide.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <OrganizationSchema />
      <LocalBusinessSchema />
      <WebsiteSchema />
      <SiteNavigationSchema />
      <IndexHero />
      <IndexStats />
      <IndexServices />
      <IndexTrust />
      <IndexCta />
    </>
  );
}
