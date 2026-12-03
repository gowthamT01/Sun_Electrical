import type { Metadata } from "next";
import { HomePageView } from "@/components/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Licensed Electrical, Motor & Appliance Services`,
  description: siteConfig.heroDescription,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.heroHeading}`,
    description: siteConfig.heroDescription,
    type: "website",
  },
};

export default function HomePage() {
  return <HomePageView />;
}
