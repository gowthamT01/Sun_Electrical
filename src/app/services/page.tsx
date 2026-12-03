import { Suspense } from "react";
import type { Metadata } from "next";
import { ServicesPageView } from "@/components/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Services & Pricing | ${siteConfig.name}`,
  description:
    "Explore SUN Electrical services: Home Appliance Repair, 0.5–2 HP Motor Servicing, Industrial VFD & Panel Works, and Electrical Products in Karnataka.",
};

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-bg" />}>
      <ServicesPageView />
    </Suspense>
  );
}
