"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  ChevronDown,
  Phone,
  Menu,
  X,
  Wrench,
  Gauge,
  Factory,
  Package,
  Youtube,
} from "lucide-react";
import { siteConfig, type ServiceCategorySlug } from "@/config/site";
import { ROUTES, isRouteActive } from "@/router";
import {
  CustomDropdown,
  WhatsAppButton,
  type DropdownOption,
} from "@/components/common";

const dropdownIcons: Record<ServiceCategorySlug, typeof Wrench> = {
  appliances: Wrench,
  motor: Gauge,
  industrial: Factory,
  products: Package,
};

const locationOptions: readonly DropdownOption[] = [
  {
    label: "Chamarajanagara & Hanuru",
    value: "chamarajanagara",
    description: "Puduramapura, Hanuru & Doddalathur",
    icon: <MapPin className="w-4 h-4 text-brand-accent" />,
  },
  {
    label: "Mysore City",
    value: "mysore",
    description: "Residential, appliance & motor service",
    icon: <MapPin className="w-4 h-4 text-brand-accent" />,
  },
  {
    label: "Karnataka Industrial",
    value: "karnataka",
    description: "Grade I licensed industrial works",
    icon: <Factory className="w-4 h-4 text-brand-accent" />,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState("chamarajanagara");

  const isHomeActive = isRouteActive(pathname, ROUTES.HOME);
  const isServicesActive = isRouteActive(pathname, ROUTES.SERVICES);
  const isAboutActive = isRouteActive(pathname, ROUTES.ABOUT);
  const isYouTubeActive = isRouteActive(pathname, ROUTES.YOUTUBE);

  const serviceDropdownOptions: DropdownOption[] = siteConfig.serviceDropdown.map(
    (item) => {
      const Icon = dropdownIcons[item.slug];
      return {
        label: item.label,
        value: item.slug,
        description: item.description,
        href: item.href,
        icon: <Icon className="w-4 h-4 text-brand-accent" />,
      };
    }
  );

  return (
    <header className="sticky top-0 z-50 bg-brand-bg/95 backdrop-blur border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Left: Round Logo + Navigation */}
        <div className="flex items-center gap-8">
          <Link
            href={ROUTES.HOME}
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label={siteConfig.name}
          >
            <Image
              src="/images/sun-electrical-logo.png"
              alt={`${siteConfig.name} logo`}
              width={44}
              height={44}
              priority
              className="w-11 h-11 rounded-full object-cover ring-1 ring-brand-border shadow-xs group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <span className="block text-[15px] font-bold tracking-tight text-brand-text">
                SUN
              </span>
              <span className="block text-[12px] font-medium text-brand-muted -mt-0.5">
                Electrical
              </span>
            </div>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6"
          >
            <Link
              href={ROUTES.HOME}
              className={`text-sm font-medium transition-colors py-1 border-b-2 ${
                isHomeActive
                  ? "text-brand-accent border-brand-accent font-semibold"
                  : "text-brand-muted border-transparent hover:text-brand-text"
              }`}
            >
              Home
            </Link>

            <CustomDropdown
              mode="menu"
              triggerMode="hover"
              label="Services"
              options={serviceDropdownOptions}
              isActive={isServicesActive}
              menuWidthClass="w-80"
              footerAction={{ label: "View All Services", href: ROUTES.SERVICES }}
              triggerClassName={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-1 border-b-2 cursor-pointer ${
                isServicesActive
                  ? "text-brand-accent border-brand-accent font-semibold"
                  : "text-brand-muted border-transparent hover:text-brand-text"
              }`}
            />

            <Link
              href={ROUTES.ABOUT}
              className={`text-sm font-medium transition-colors py-1 border-b-2 ${
                isAboutActive
                  ? "text-brand-accent border-brand-accent font-semibold"
                  : "text-brand-muted border-transparent hover:text-brand-text"
              }`}
            >
              About Us
            </Link>

            <Link
              href={ROUTES.YOUTUBE}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors py-1 border-b-2 ${
                isYouTubeActive
                  ? "text-brand-accent border-brand-accent font-semibold"
                  : "text-brand-muted border-transparent hover:text-brand-text"
              }`}
            >
              <Youtube className="w-4 h-4 text-brand-danger" />
              <span>YouTube</span>
            </Link>

            <Link
              href={ROUTES.CONTACT}
              className="text-sm font-medium text-brand-muted border-b-2 border-transparent hover:text-brand-text transition-colors py-1"
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Center/Right: Interactive Service Area Dropdown + Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <CustomDropdown
              mode="select"
              align="right"
              label={siteConfig.location.displayLabel}
              selectedValue={selectedArea}
              onSelect={(value) => setSelectedArea(value)}
              options={locationOptions}
              icon={<MapPin className="w-4 h-4 text-brand-accent shrink-0" />}
              menuWidthClass="w-72"
              triggerClassName="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-brand-border bg-brand-surface text-sm text-brand-text min-w-[220px] justify-between hover:bg-brand-surface-alt transition-colors cursor-pointer"
            />
          </div>

          <a
            href={siteConfig.contact.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-brand-border bg-brand-surface text-sm font-medium text-brand-text hover:bg-brand-surface-alt transition-colors"
            title="Call SUN Electrical"
          >
            <Phone className="w-4 h-4 text-brand-text" />
            <span className="hidden xl:inline">Call</span>
          </a>

          <WhatsAppButton
            label="WhatsApp"
            variant="secondary"
            className="!px-3.5 !py-2 !rounded-lg hover:!bg-brand-accent hover:!border-brand-accent hover:!text-white"
            message={`Hello ${siteConfig.name}, I would like to enquire about electrical services.`}
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-brand-border text-brand-text hover:bg-brand-surface"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-brand-border bg-brand-bg px-4 py-4 space-y-3">
          <CustomDropdown
            mode="select"
            label={siteConfig.location.displayLabel}
            selectedValue={selectedArea}
            onSelect={(value) => setSelectedArea(value)}
            options={locationOptions}
            icon={<MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />}
            menuWidthClass="w-full"
            triggerClassName="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-brand-border bg-brand-surface text-xs text-brand-text cursor-pointer"
          />

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            <Link
              href={ROUTES.HOME}
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                isHomeActive
                  ? "bg-brand-surface text-brand-accent font-semibold"
                  : "text-brand-text hover:bg-brand-surface"
              }`}
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ${
                  isServicesActive
                    ? "bg-brand-surface text-brand-accent font-semibold"
                    : "text-brand-text hover:bg-brand-surface"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180 text-brand-accent" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-brand-border space-y-1">
                  <Link
                    href={ROUTES.SERVICES}
                    onClick={() => {
                      setMobileServicesOpen(false);
                      setMobileOpen(false);
                    }}
                    className="block px-3 py-2 rounded-lg text-sm font-semibold text-brand-accent hover:bg-brand-surface"
                  >
                    All Services
                  </Link>
                  {siteConfig.serviceDropdown.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      onClick={() => {
                        setMobileServicesOpen(false);
                        setMobileOpen(false);
                      }}
                      className="block px-3 py-2 rounded-lg text-sm text-brand-muted hover:text-brand-accent hover:bg-brand-surface"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href={ROUTES.ABOUT}
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                isAboutActive
                  ? "bg-brand-surface text-brand-accent font-semibold"
                  : "text-brand-text hover:bg-brand-surface"
              }`}
            >
              About Us
            </Link>

            <Link
              href={ROUTES.YOUTUBE}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                isYouTubeActive
                  ? "bg-brand-surface text-brand-accent font-semibold"
                  : "text-brand-text hover:bg-brand-surface"
              }`}
            >
              <Youtube className="w-4 h-4 text-brand-danger" />
              <span>YouTube</span>
            </Link>

            <Link
              href={ROUTES.CONTACT}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-brand-text hover:bg-brand-surface"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
