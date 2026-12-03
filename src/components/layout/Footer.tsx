import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/sun-electrical-logo.png"
                alt={`${siteConfig.name} logo`}
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover ring-1 ring-brand-border"
              />
              <span className="text-base font-bold text-brand-text">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm text-brand-muted leading-relaxed">
              {siteConfig.tagline} Licensed electrical installation, appliance
              repair, motor servicing, and industrial maintenance across
              Karnataka.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-text">
              <ShieldCheck className="w-4 h-4 text-brand-success shrink-0" />
              <span>
                Permit No: {siteConfig.engineerProfile.license.permitNo} (Grade I)
              </span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-brand-text mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-brand-muted">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-brand-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered Address & Service Info */}
          <div className="space-y-2.5 text-sm text-brand-muted">
            <h3 className="text-sm font-semibold text-brand-text mb-3">
              Location &amp; Service Hours
            </h3>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-text" />
              <span>{siteConfig.location.registeredAddress}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-brand-text" />
              <a
                href={siteConfig.contact.phoneHref}
                className="hover:text-brand-accent transition-colors"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0 text-brand-text" />
              <span>{siteConfig.location.hours}</span>
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-brand-subtle">
          <p className="max-w-2xl">{siteConfig.pricingDisclaimer}</p>
          <p className="shrink-0">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
