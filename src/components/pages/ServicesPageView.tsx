"use client";

import { motion } from "framer-motion";
import {
  Wrench,
  Gauge,
  Factory,
  Package,
  ShieldCheck,
  Info,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useServiceFilter } from "@/hooks";
import type { ServiceCategoryFilter } from "@/services";
import {
  CustomDropdown,
  FilterPills,
  ServiceCard,
  WhatsAppButton,
  type DropdownOption,
  type FilterPillItem,
} from "@/components/common";

const filterItems: readonly FilterPillItem<ServiceCategoryFilter>[] = [
  { label: "All", value: "All" },
  {
    label: "Appliances",
    value: "Appliances",
    icon: <Wrench className="w-3.5 h-3.5" />,
  },
  {
    label: "Motor",
    value: "Motor",
    icon: <Gauge className="w-3.5 h-3.5" />,
  },
  {
    label: "Industrial Services",
    value: "Industrial Services",
    icon: <Factory className="w-3.5 h-3.5" />,
  },
  {
    label: "Products Available",
    value: "Products Available",
    icon: <Package className="w-3.5 h-3.5" />,
  },
];

const dropdownOptions: readonly DropdownOption<ServiceCategoryFilter>[] =
  filterItems.map((item) => ({
    label: item.label,
    value: item.value,
    icon: item.icon,
  }));

export function ServicesPageView() {
  const { selectedCategory, filteredServices, setCategory } = useServiceFilter();

  return (
    <div className="bg-brand-bg">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-surface-alt border border-brand-border text-xs font-semibold text-brand-text">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-success" />
              <span>
                Grade I Licensed Services • Permit{" "}
                {siteConfig.engineerProfile.license.permitNo}
              </span>
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-text">
              Electrical Services &amp; Estimated Charges
            </h1>

            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Browse our complete catalog for home appliances, 0.5–2 HP motors
              &amp; pumps, industrial VFD/panel maintenance, and electrical
              products.
            </p>
          </div>

          <WhatsAppButton
            label="Request Custom Quote"
            variant="primary"
            className="shrink-0 self-start lg:self-center !py-3"
            message={`Hello ${siteConfig.name}, I would like to book an electrical service (${selectedCategory}).`}
          />
        </motion.div>
      </section>

      {/* Category Filter Dropdown (Mobile) + Filter Pills (Desktop) + Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="pb-6 mb-8 border-b border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="sm:hidden">
            <CustomDropdown
              mode="select"
              label="Select Service Category"
              selectedValue={selectedCategory}
              onSelect={(val) => setCategory(val)}
              options={dropdownOptions}
              menuWidthClass="w-full"
              triggerClassName="w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm font-semibold text-brand-text cursor-pointer"
            />
          </div>

          <div className="hidden sm:block">
            <FilterPills
              items={filterItems}
              selected={selectedCategory}
              onChange={setCategory}
              variant="card"
            />
          </div>

          <span className="text-xs font-medium text-brand-muted">
            Showing {filteredServices.length} services
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-brand-surface border border-brand-border p-4 sm:p-5 flex items-start gap-3 text-xs text-brand-muted">
          <Info className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
          <p className="leading-relaxed">{siteConfig.pricingDisclaimer}</p>
        </div>
      </section>
    </div>
  );
}
