"use client";

import {
  Plug,
  Fan,
  Lightbulb,
  Wrench,
  Gauge,
  ShieldCheck,
  Factory,
  Package,
  Star,
  CheckCircle2,
} from "lucide-react";
import type { ElectricalService, ServiceIconKey } from "@/data/services";
import { siteConfig } from "@/config/site";
import { formatINR } from "@/utils/formatCurrency";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const iconMap: Record<ServiceIconKey, typeof Plug> = {
  plug: Plug,
  fan: Fan,
  lightbulb: Lightbulb,
  wrench: Wrench,
  gauge: Gauge,
  shield: ShieldCheck,
  factory: Factory,
  package: Package,
};

interface ServiceCardProps {
  service: ElectricalService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon];
  const whatsappMessage = `Hello ${siteConfig.name}, I would like a quote for "${service.name}" (Starting at ${formatINR(
    service.price
  )}) in ${siteConfig.location.city}.`;

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-brand-surface border border-brand-border p-4 transition-colors hover:border-brand-accent/60">
      <div>
        {/* Warm Beige Card Visual Header */}
        <div className="relative h-40 rounded-xl bg-brand-surface-alt border border-brand-border/80 flex items-center justify-center overflow-hidden mb-3.5 transition-colors group-hover:border-brand-accent/40">
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-bg border border-brand-border text-[11px] font-medium text-brand-text shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-success shrink-0" />
            <span>{service.badgeText}</span>
          </span>

          <div className="w-15 h-15 rounded-2xl bg-brand-bg border border-brand-border flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Icon className="w-7 h-7 text-brand-primary" strokeWidth={1.75} />
          </div>
        </div>

        {/* Service Title & Meta */}
        <h3 className="text-[15px] font-semibold text-brand-text leading-snug">
          {service.name}
        </h3>

        <div className="mt-1 flex items-center gap-1.5 text-xs text-brand-muted">
          <Star className="w-3.5 h-3.5 fill-brand-text text-brand-text" />
          <span className="font-medium text-brand-text">{service.rating}</span>
          <span>({service.reviewsCount})</span>
          <span className="text-brand-subtle">• {service.category}</span>
        </div>

        <p className="mt-2 text-xs text-brand-muted leading-relaxed line-clamp-2">
          {service.shortDescription}
        </p>
      </div>

      {/* Price & Reusable Quote Button */}
      <div className="mt-4 pt-3 border-t border-brand-border/70 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[11px] text-brand-subtle">
            {service.unit}
          </span>
          <span className="text-base font-bold text-brand-text">
            {formatINR(service.price)}
          </span>
        </div>

        <WhatsAppButton
          label="Get Quote"
          variant="compact"
          message={whatsappMessage}
        />
      </div>
    </article>
  );
}
