"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  GraduationCap,
  Briefcase,
  MapPin,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Clock,
  Target,
  Eye,
  Wrench,
  MessageSquare,
  Phone,
  ClipboardCheck,
  SearchCheck,
  Lightbulb,
  Shield,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/router";
import { SectionHeading, WhatsAppButton } from "@/components/common";

const { engineerProfile, location } = siteConfig;
const { license } = engineerProfile;

const whyChooseItems = [
  {
    title: "Professional Service",
    description:
      "Structured engineering execution led by a B.E. (EEE) graduate with industrial plant experience.",
    icon: Briefcase,
  },
  {
    title: "Safety-Focused Approach",
    description:
      "Strict adherence to Karnataka Electrical Inspectorate standards, earthing checks, and safe isolation.",
    icon: ShieldCheck,
  },
  {
    title: "Quality Workmanship",
    description:
      "Clean wiring terminations, tested motor servicing, and reliable installation practices.",
    icon: Wrench,
  },
  {
    title: "Reliable Customer Support",
    description:
      "Prompt assistance for residential homes, commercial spaces, and industrial workshops.",
    icon: Phone,
  },
  {
    title: "Transparent Communication",
    description:
      "Clear inspection feedback, upfront ₹ service estimates, and separate spare-part clarity.",
    icon: MessageSquare,
  },
];

const workApproachSteps = [
  {
    step: "01",
    title: "Understanding Customer Requirements",
    description:
      "We listen carefully to your electrical issue, appliance fault, motor requirement, or installation goal.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Assessing the Electrical Work",
    description:
      "We inspect panels, wiring, load ratings, insulation resistance, or equipment condition on site.",
    icon: SearchCheck,
  },
  {
    step: "03",
    title: "Providing Suitable Solutions",
    description:
      "We recommend the safest, most cost-effective repair or installation plan with clear ₹ pricing.",
    icon: Lightbulb,
  },
  {
    step: "04",
    title: "Safety & Quality Checks",
    description:
      "Every job is completed with multimeter/Megger verification, load testing, and clean handover.",
    icon: ClipboardCheck,
  },
];

export function AboutPageView() {
  const whatsappMessage = `Hello ${siteConfig.name}, I would like to enquire about professional electrical services.`;

  return (
    <div className="bg-brand-bg">
      {/* 1. About Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-surface-alt border border-brand-border text-xs font-semibold text-brand-text">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-success" />
              <span>Karnataka Grade I Licensed • Permit {license.permitNo}</span>
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-text leading-tight">
              About SUN ELECTRICAL
            </h1>

            <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-2xl">
              {siteConfig.name} delivers dependable electrical installation,
              maintenance, motor servicing, home appliance repair, and
              industrial electrical solutions across Chamarajanagara, Mysore,
              and Karnataka—built on licensed safety and practical engineering.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={ROUTES.SERVICES}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-accent text-white text-sm font-semibold hover:bg-brand-accent-hover transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <WhatsAppButton
                label="WhatsApp Us"
                variant="secondary"
                className="!px-4 !bg-brand-surface-alt hover:!bg-brand-bg"
                message={whatsappMessage}
              />
            </div>
          </div>

          <div className="lg:col-span-5 relative h-64 sm:h-72 rounded-xl overflow-hidden border border-brand-border bg-brand-surface-alt">
            <Image
              src="/images/electrical-workshop.jpg"
              alt="SUN Electrical organized workshop featuring switchgear distribution panel and precision testing meters"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 2. Who We Are + Licensed Engineer & Permit Card (DOB Hidden) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-brand-border bg-brand-surface">
            <Image
              src="/images/electrical-engineer.jpg"
              alt="Licensed electrical engineer inspecting a commercial MCB distribution panel with safety gear and multimeter"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
              Engineering Expertise Backed by Official Certification
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Founded by{" "}
              <strong className="font-semibold text-brand-text">
                {engineerProfile.name}
              </strong>{" "}
              ({engineerProfile.qualification}), {siteConfig.name} brings{" "}
              <strong className="font-semibold text-brand-text">
                {engineerProfile.experienceSummary}
              </strong>{" "}
              into everyday residential, commercial, and industrial electrical
              services.
            </p>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              From home switchboards, LED lighting, and appliance diagnostics to
              0.5–2 HP motor servicing, pump rewinding, VFD parameters, and
              protection relay troubleshooting, we handle every electrical task
              with certified discipline.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-brand-surface border border-brand-border p-3.5">
                <GraduationCap className="w-4 h-4 text-brand-accent mb-1.5" />
                <p className="text-xs font-bold text-brand-text">B.E. (EEE)</p>
                <p className="text-[11px] text-brand-muted mt-0.5">
                  Electrical &amp; Electronics Engg.
                </p>
              </div>
              <div className="rounded-xl bg-brand-surface border border-brand-border p-3.5">
                <Briefcase className="w-4 h-4 text-brand-accent mb-1.5" />
                <p className="text-xs font-bold text-brand-text">
                  3 Years Experience
                </p>
                <p className="text-[11px] text-brand-muted mt-0.5">
                  Toyota Kirloskar Motor
                </p>
              </div>
              <div className="rounded-xl bg-brand-surface border border-brand-border p-3.5">
                <Shield className="w-4 h-4 text-brand-accent mb-1.5" />
                <p className="text-xs font-bold text-brand-text">
                  Grade I Permit
                </p>
                <p className="text-[11px] text-brand-muted mt-0.5">
                  Karnataka Govt. Licensed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Official License & Location Row (DOB Excluded for Privacy) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-brand-surface border border-brand-border overflow-hidden shadow-xs">
            <div className="bg-brand-primary text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/75">
                  Government of Karnataka • Department of Electrical Inspectorate
                </p>
                <h3 className="text-base sm:text-lg font-bold mt-0.5">
                  {license.title}
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-brand-accent text-white text-xs font-bold shrink-0">
                {license.categoryCode}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <span className="block text-[11px] uppercase tracking-wide text-brand-subtle">
                    Permit Holder Name
                  </span>
                  <span className="block text-sm font-bold text-brand-text mt-1">
                    {engineerProfile.name}
                  </span>
                </div>

                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <span className="block text-[11px] uppercase tracking-wide text-brand-subtle">
                    Permit Number
                  </span>
                  <span className="block text-sm font-bold text-brand-accent mt-1">
                    {license.permitNo}
                  </span>
                </div>

                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <span className="block text-[11px] uppercase tracking-wide text-brand-subtle">
                    Validity Period
                  </span>
                  <span className="block text-sm font-semibold text-brand-text mt-1">
                    {license.validFrom} to {license.validTo}
                  </span>
                </div>

                <div className="rounded-xl bg-brand-bg border border-brand-border p-3.5">
                  <span className="block text-[11px] uppercase tracking-wide text-brand-subtle">
                    COP Number &amp; Effective Date
                  </span>
                  <span className="block text-sm font-semibold text-brand-text mt-1">
                    {license.permitNo} (From {license.copFrom})
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-brand-surface-alt border border-brand-border p-4 space-y-1.5 text-xs text-brand-muted">
                <p className="flex items-center gap-2 font-semibold text-brand-text">
                  <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0" />
                  <span>
                    {license.jurisdiction} • {license.formRule}
                  </span>
                </p>
                <p>{license.issuingAuthority}</p>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-brand-subtle">
                  Official KSEI License Record
                </span>

                <a
                  href={license.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-accent text-white text-xs font-semibold hover:bg-brand-accent-hover transition-colors"
                >
                  <span>Verify on KSEI Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-brand-surface border border-brand-border p-6 space-y-5">
            <div className="flex items-center gap-3">
              <Image
                src="/images/sun-electrical-logo.png"
                alt={`${siteConfig.name} logo`}
                width={52}
                height={52}
                className="w-13 h-13 rounded-full object-cover ring-1 ring-brand-border shrink-0"
              />
              <div>
                <h3 className="text-base font-bold text-brand-text">
                  {siteConfig.name}
                </h3>
                <p className="text-xs text-brand-muted">{siteConfig.tagline}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-brand-muted">
              <div className="rounded-xl bg-brand-bg border border-brand-border p-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-brand-text">
                    Registered Location
                  </p>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                    {location.registeredAddress}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-brand-bg border border-brand-border p-4 flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-brand-text">
                    Service Region &amp; Hours
                  </p>
                  <p className="text-xs text-brand-muted mt-1">
                    {location.serviceAreaNote}
                  </p>
                  <p className="text-xs text-brand-subtle mt-1">
                    {location.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 3. Our Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeading
          title="Our Mission & Vision"
          subtitle="Focused on safe electrical engineering, reliable performance, and lasting customer trust."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-brand-surface border border-brand-border p-7 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center">
              <Target className="w-5 h-5 text-brand-accent" />
            </div>
            <h3 className="text-lg font-bold text-brand-text">Our Mission</h3>
            <p className="text-sm text-brand-muted leading-relaxed">
              To deliver safe, timely, and cost-transparent electrical
              installation, appliance repair, motor servicing, and industrial
              troubleshooting—ensuring every connection meets statutory safety
              standards and earns customer confidence.
            </p>
          </div>

          <div className="rounded-2xl bg-brand-surface-alt border border-brand-border p-7 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center">
              <Eye className="w-5 h-5 text-brand-accent" />
            </div>
            <h3 className="text-lg font-bold text-brand-text">Our Vision</h3>
            <p className="text-sm text-brand-muted leading-relaxed">
              To be the most trusted licensed electrical engineering partner for
              households, commercial establishments, and industrial facilities
              across Chamarajanagara, Mysore, and Karnataka through technical
              precision and honest service.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 4. Why Choose SUN ELECTRICAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeading
          title="Why Choose SUN ELECTRICAL"
          subtitle="Practical engineering standards across every service call."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-brand-surface border border-brand-border p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center">
                  <Icon className="w-5 h-5 text-brand-accent" />
                </div>
                <h3 className="text-base font-semibold text-brand-text">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 5. Our Work Approach */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeading
          title="Our Work Approach"
          subtitle="A clear four-step method from initial requirement to final safety testing."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workApproachSteps.map((item) => {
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

      {/* 6. Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-2xl bg-brand-surface border border-brand-border p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-text">
              Need Professional Electrical Services?
            </h2>
            <p className="text-sm sm:text-base text-brand-muted">
              Connect with {siteConfig.name} for residential repairs, motor
              servicing, or industrial electrical maintenance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={ROUTES.CONTACT}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-brand-border bg-brand-surface-alt text-sm font-semibold text-brand-text hover:bg-brand-bg transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Contact Us</span>
            </Link>

            <WhatsAppButton
              label="WhatsApp Us"
              variant="primary"
              className="!py-3"
              message={whatsappMessage}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
