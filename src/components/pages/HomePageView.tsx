"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
  Gauge,
  Factory,
  Package,
  Youtube,
  ClipboardCheck,
  SearchCheck,
  Zap,
} from "lucide-react";
import { siteConfig, type ServiceCategorySlug } from "@/config/site";
import { youtubeChannelConfig } from "@/data/videos";
import { ROUTES } from "@/router";
import { getPopularServices } from "@/services";
import {
  SectionHeading,
  ServiceCard,
  WhatsAppButton,
} from "@/components/common";

const pillarIcons: Record<ServiceCategorySlug, typeof Wrench> = {
  appliances: Wrench,
  motor: Gauge,
  industrial: Factory,
  products: Package,
};

const workProcess = [
  {
    step: "01",
    title: "Enquire or Book",
    description:
      "Message us on WhatsApp or call with your appliance, motor, or electrical requirement.",
    icon: MessageCircle,
  },
  {
    step: "02",
    title: "On-Site Inspection",
    description:
      "Thorough electrical assessment and upfront ₹ estimate before any work begins.",
    icon: SearchCheck,
  },
  {
    step: "03",
    title: "Safe Execution",
    description:
      "Licensed installation, rewiring, motor servicing, or panel repair with genuine parts.",
    icon: Zap,
  },
  {
    step: "04",
    title: "Testing & Handover",
    description:
      "Insulation, load, and safety verification so every connection runs reliably.",
    icon: ClipboardCheck,
  },
];

export function HomePageView() {
  const popularServices = getPopularServices();
  const generalWhatsAppMessage = `Hello ${siteConfig.name}, I need electrical service support.`;

  return (
    <div className="bg-brand-bg">
      {/* 1. Welcome Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 md:pt-16 md:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-surface border border-brand-border text-xs font-medium text-brand-muted">
              <MapPin className="w-3.5 h-3.5 text-brand-accent" />
              <span>{siteConfig.location.serviceAreaNote}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-brand-text leading-[1.15]">
              {siteConfig.heroHeading}
            </h1>

            <p className="text-base sm:text-lg text-brand-muted max-w-2xl leading-relaxed">
              {siteConfig.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href={ROUTES.SERVICES}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-accent text-white text-sm font-semibold hover:bg-brand-accent-hover transition-colors shadow-xs"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <WhatsAppButton
                label="Book via WhatsApp"
                variant="secondary"
                className="!py-3"
                message={generalWhatsAppMessage}
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-brand-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-success" />
                Karnataka Grade I Licensed ({siteConfig.engineerProfile.license.permitNo})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-success" />
                Appliance, Motor &amp; Industrial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-success" />
                Upfront ₹ Estimates
              </span>
            </div>
          </motion.div>

          {/* Right Quick Summary Card (Beige Surface) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                    {siteConfig.name}
                  </p>
                  <h2 className="text-lg font-bold text-brand-text mt-0.5">
                    {siteConfig.tagline}
                  </h2>
                </div>
                <Image
                  src="/images/sun-electrical-logo.png"
                  alt={`${siteConfig.name} logo`}
                  width={52}
                  height={52}
                  className="w-13 h-13 rounded-full object-cover ring-1 ring-brand-border shadow-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <p className="text-xs text-brand-subtle">Home &amp; Products</p>
                  <p className="text-sm font-semibold text-brand-text mt-1">
                    Starts at ₹100
                  </p>
                </div>
                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <p className="text-xs text-brand-subtle">Appliance Repair</p>
                  <p className="text-sm font-semibold text-brand-text mt-1">
                    Starts at ₹200
                  </p>
                </div>
                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <p className="text-xs text-brand-subtle">Motor Servicing</p>
                  <p className="text-sm font-semibold text-brand-text mt-1">
                    Starts at ₹400
                  </p>
                </div>
                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <p className="text-xs text-brand-subtle">Licensed Permit</p>
                  <p className="text-sm font-semibold text-brand-text mt-1">
                    Grade I (KA)
                  </p>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between gap-3 text-xs">
                <span className="text-brand-subtle">
                  Spare parts charged separately after inspection.
                </span>
                <Link
                  href={ROUTES.SERVICES}
                  className="font-semibold text-brand-accent hover:underline shrink-0"
                >
                  All Rates →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 2. Navigate to Services by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeading
          title="What We Offer"
          subtitle="Choose a service division to view full pricing and details."
          action={{ label: "Browse All Services", href: ROUTES.SERVICES }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.serviceDropdown.map((item) => {
            const Icon = pillarIcons[item.slug];
            return (
              <Link
                key={item.slug}
                href={item.href}
                className="group rounded-2xl bg-brand-surface border border-brand-border p-6 flex flex-col justify-between gap-4 hover:border-brand-accent transition-colors"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center group-hover:bg-brand-accent group-hover:text-white group-hover:border-brand-accent transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-brand-text group-hover:text-brand-accent transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent">
                  <span>View Services</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 3. Popular Services Preview */}
      <section
        id="services"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
      >
        <SectionHeading
          title="Popular Electrical Services"
          subtitle="Most requested residential, motor, and industrial services with starting charges in ₹."
          action={{ label: "View Full Price List", href: ROUTES.SERVICES }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {popularServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 4. Concise About SUN ELECTRICAL Section (After Services) */}
      <section
        aria-labelledby="home-about-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
      >
        <div className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative h-64 sm:h-76 rounded-xl overflow-hidden border border-brand-border bg-brand-surface-alt">
            <Image
              src="/images/electrical-workshop.jpg"
              alt="SUN Electrical organized workshop with distribution switchgear panel, copper coils, and precision electrical testing instruments"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-surface-alt border border-brand-border text-xs font-semibold text-brand-text">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-success" />
              <span>About {siteConfig.name}</span>
            </span>

            <h2
              id="home-about-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text leading-snug"
            >
              Safe, Licensed Electrical Expertise for Homes &amp; Industries
            </h2>

            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Led by{" "}
              <strong className="font-semibold text-brand-text">
                {siteConfig.engineerProfile.name}
              </strong>{" "}
              (B.E. EEE) with 3 years of industrial electrical experience at{" "}
              <strong className="font-semibold text-brand-text">
                Toyota Kirloskar Motor
              </strong>{" "}
              and an official{" "}
              <strong className="font-semibold text-brand-text">
                Karnataka State Electrical Supervisor Permit Grade I
              </strong>
              , {siteConfig.name} provides home appliance repair, motor
              servicing, industrial switchgear &amp; VFD work, and reliable
              electrical installations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-brand-text font-medium">
              <div className="flex items-center gap-2 rounded-xl bg-brand-bg border border-brand-border px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0" />
                <span>Permit No: {siteConfig.engineerProfile.license.permitNo}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-brand-bg border border-brand-border px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0" />
                <span>Safety-First Testing &amp; Quality Checks</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-brand-bg border border-brand-border px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0" />
                <span>Residential, Commercial &amp; Industrial</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-brand-bg border border-brand-border px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0" />
                <span>Clear Estimates &amp; Customer Support</span>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href={ROUTES.ABOUT}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-accent text-white text-sm font-semibold hover:bg-brand-accent-hover transition-colors shadow-xs"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 5. How We Work */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeading
          title="How We Work"
          subtitle="Simple, transparent, and safety-first electrical service from call to completion."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workProcess.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl bg-brand-surface border border-brand-border p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand-accent" />
                  </div>
                  <span className="text-xs font-bold text-brand-subtle">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-brand-text">
                  {item.title}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. YouTube & Contact CTA Strips */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6"
      >
        <div className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent">
              <Youtube className="w-4 h-4 text-brand-danger" />
              <span>{youtubeChannelConfig.channelHandle}</span>
            </div>
            <h2 className="text-xl font-bold text-brand-text">
              Watch Practical Electrical Guides &amp; Field Demos
            </h2>
            <p className="text-sm text-brand-muted">
              Explore our channel videos and shorts covering motor fault
              rectification, VFD programming, protection relays, Megger testing,
              and solar wiring.
            </p>
          </div>

          <Link
            href={ROUTES.YOUTUBE}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-brand-border bg-brand-surface-alt text-sm font-semibold text-brand-text hover:bg-brand-bg transition-colors shrink-0"
          >
            <Youtube className="w-4 h-4 text-brand-danger" />
            <span>Open Video Library</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-2xl bg-brand-surface border border-brand-border p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-success">
              <ShieldCheck className="w-4 h-4" />
              <span>
                Licensed Supervisor Permit {siteConfig.engineerProfile.license.permitNo}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-brand-text">
              Need a Licensed Electrician Today?
            </h2>
            <p className="text-sm text-brand-muted">
              Reach out by phone or WhatsApp for quick troubleshooting,
              appliance repair, motor servicing, or industrial maintenance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-brand-border bg-brand-surface-alt text-sm font-semibold text-brand-text hover:bg-brand-bg transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <WhatsAppButton
              label="Chat on WhatsApp"
              variant="primary"
              message={generalWhatsAppMessage}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
