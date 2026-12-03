import { ROUTES, buildServicesCategoryRoute } from "@/router/routes";

export type ServiceCategorySlug =
  | "appliances"
  | "motor"
  | "industrial"
  | "products";

export interface ServiceDropdownItem {
  label: string;
  description: string;
  slug: ServiceCategorySlug;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "SUN Electrical",
  shortBadge: "SE",
  tagline: "Powering Every Connection.",
  heroHeading: "Reliable Electrical Solutions for Every Need",
  heroDescription:
    "Welcome to SUN Electrical — delivering Grade I licensed electrical installation, industrial maintenance, motor servicing, home appliance repair, and quality electrical products across Chamarajanagara, Mysore, and Karnataka.",
  engineerProfile: {
    name: "Sengotecholan S",
    role: "Founder & Licensed Electrical Supervisor",
    qualification: "B.E. (EEE) — Electrical & Electronics Engineering",
    experienceSummary: "3 Years Experience at Toyota Kirloskar Motor",
    experienceYears: "3+ Years Industrial Experience",
    license: {
      title: "Karnataka State — Electrical Supervisor Permit Grade I",
      categoryCode: "SG1",
      formRule: "Form 1 (Rule No. 17)",
      permitNo: "1SP182554CMA",
      copFrom: "01/08/2024",
      validFrom: "01/08/2025",
      validTo: "31/07/2030",
      jurisdiction: "Valid Throughout Karnataka",
      issuingAuthority:
        "Department of Electrical Inspectorate, Government of Karnataka (CEIG: Chairman LA & EB Bangalore)",
      verificationUrl:
        "https://ksei.gov.in/elsoft/LicenseRecords_View_new.aspx",
    },
  },
  location: {
    city: "Mysore & Chamarajanagara",
    state: "Karnataka",
    country: "India",
    displayLabel: "Chamarajanagara & Mysore, KA",
    serviceAreaNote:
      "Serving Chamarajanagara, Hanuru, Mysore & Industrial Zones across Karnataka",
    registeredAddress:
      "#60/2, Mariyamman Temple Street, Puduramapura, Hanuru, Doddalathur Post, Chamarajanagara – 571444, Karnataka",
    hours: "Mon – Sun: 8:00 AM – 8:30 PM",
  },
  contact: {
    phoneDisplay: "+91 74063 54575",
    phoneHref: "tel:+917406354575",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917406354575",
    email: "contact@sunelectricalmysore.com",
  },
  pricingDisclaimer:
    "All listed rates are estimated starting service charges in ₹ (INR). Spare parts, wiring, and additional materials are charged separately after on-site inspection.",
  serviceDropdown: [
    {
      label: "Appliances",
      description: "Fan, mixer, washing machine, fridge & geyser repair",
      slug: "appliances",
      href: buildServicesCategoryRoute("appliances"),
    },
    {
      label: "Motor",
      description: "0.5 HP – 2 HP motor servicing, pump & winding",
      slug: "motor",
      href: buildServicesCategoryRoute("motor"),
    },
    {
      label: "Industrial Services",
      description: "Factory wiring, VFD, panels, relays & 3-phase power",
      slug: "industrial",
      href: buildServicesCategoryRoute("industrial"),
    },
    {
      label: "Products Available",
      description: "Switches, LED lights, MCBs & wiring accessories",
      slug: "products",
      href: buildServicesCategoryRoute("products"),
    },
  ] satisfies ServiceDropdownItem[],
  navigation: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Services", href: ROUTES.SERVICES },
    { label: "About Us", href: ROUTES.ABOUT },
    { label: "YouTube", href: ROUTES.YOUTUBE },
    { label: "Contact", href: ROUTES.CONTACT },
  ] satisfies NavItem[],
} as const;
