import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About Us & License | ${siteConfig.name}`,
  description:
    "About SUN Electrical — Led by Sengotecholan S (B.E. EEE), 3 years experience at Toyota Kirloskar Motor and Karnataka Electrical Supervisor Permit Grade I holder.",
  openGraph: {
    title: `About ${siteConfig.name} | Grade I Licensed Electrical Engineering`,
    description:
      "Learn about SUN Electrical's mission, vision, safety standards, work approach, and Karnataka Electrical Supervisor Permit Grade I credentials.",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutPageView />;
}
