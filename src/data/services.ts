import type { ServiceCategorySlug } from "@/config/site";

export type ServiceIconKey =
  | "plug"
  | "fan"
  | "lightbulb"
  | "wrench"
  | "gauge"
  | "shield"
  | "factory"
  | "package";

export interface ElectricalService {
  id: string;
  name: string;
  category:
    | "Appliances"
    | "Motor"
    | "Industrial Services"
    | "Products Available";
  categorySlug: ServiceCategorySlug;
  shortDescription: string;
  price: number;
  currency: "INR";
  unit: string;
  rating: string;
  reviewsCount: string;
  badgeText: string;
  icon: ServiceIconKey;
  isPopular?: boolean;
  isActive: boolean;
}

/**
 * Centralized static service catalog.
 * Structured for future Admin Dashboard / Supabase PostgreSQL integration.
 */
export const allServices: ElectricalService[] = [
  // Appliances
  {
    id: "appl-001",
    name: "Ceiling Fan Repair & Servicing",
    category: "Appliances",
    categorySlug: "appliances",
    shortDescription:
      "Capacitor replacement, speed regulator check, bearing noise fix, and rewinding.",
    price: 200,
    currency: "INR",
    unit: "Starting from",
    rating: "4.85",
    reviewsCount: "380+",
    badgeText: "30-day service warranty",
    icon: "fan",
    isPopular: true,
    isActive: true,
  },
  {
    id: "appl-002",
    name: "Ceiling Fan Installation",
    category: "Appliances",
    categorySlug: "appliances",
    shortDescription:
      "Safe mounting, downrod wiring, balancing, and regulator connection.",
    price: 250,
    currency: "INR",
    unit: "Starting from",
    rating: "4.89",
    reviewsCount: "260+",
    badgeText: "Clean installation",
    icon: "fan",
    isPopular: false,
    isActive: true,
  },
  {
    id: "appl-003",
    name: "Mixer Grinder Repair",
    category: "Appliances",
    categorySlug: "appliances",
    shortDescription:
      "Armature check, carbon brush replacement, overload switch, and coupler fix.",
    price: 250,
    currency: "INR",
    unit: "Starting from",
    rating: "4.84",
    reviewsCount: "290+",
    badgeText: "Quick turnaround",
    icon: "wrench",
    isPopular: true,
    isActive: true,
  },
  {
    id: "appl-004",
    name: "Washing Machine Inspection",
    category: "Appliances",
    categorySlug: "appliances",
    shortDescription:
      "Power board, spin motor, drain pump, and electrical fault diagnosis.",
    price: 250,
    currency: "INR",
    unit: "Starting from",
    rating: "4.86",
    reviewsCount: "190+",
    badgeText: "Doorstep diagnosis",
    icon: "wrench",
    isPopular: false,
    isActive: true,
  },
  {
    id: "appl-005",
    name: "Refrigerator Electrical Inspection",
    category: "Appliances",
    categorySlug: "appliances",
    shortDescription:
      "Relay, overload protector, thermostat, and compressor supply check.",
    price: 300,
    currency: "INR",
    unit: "Starting from",
    rating: "4.83",
    reviewsCount: "175+",
    badgeText: "Doorstep service",
    icon: "wrench",
    isPopular: false,
    isActive: true,
  },
  {
    id: "appl-006",
    name: "Water Heater / Geyser Repair",
    category: "Appliances",
    categorySlug: "appliances",
    shortDescription:
      "Heating element check, thermostat replacement, and 16A power socket safety.",
    price: 250,
    currency: "INR",
    unit: "Starting from",
    rating: "4.88",
    reviewsCount: "240+",
    badgeText: "Safety tested",
    icon: "wrench",
    isPopular: false,
    isActive: true,
  },

  // Motor
  {
    id: "motor-001",
    name: "0.5 HP Motor Servicing",
    category: "Motor",
    categorySlug: "motor",
    shortDescription:
      "Inspection, winding resistance Megger check, capacitor & bearing servicing.",
    price: 400,
    currency: "INR",
    unit: "Starting from",
    rating: "4.89",
    reviewsCount: "240+",
    badgeText: "Workshop & on-site",
    icon: "gauge",
    isPopular: true,
    isActive: true,
  },
  {
    id: "motor-002",
    name: "1 HP Motor Servicing",
    category: "Motor",
    categorySlug: "motor",
    shortDescription:
      "Full motor servicing, ampere load check, coil insulation test, and starter setup.",
    price: 600,
    currency: "INR",
    unit: "Starting from",
    rating: "4.91",
    reviewsCount: "215+",
    badgeText: "Tested load run",
    icon: "gauge",
    isPopular: false,
    isActive: true,
  },
  {
    id: "motor-003",
    name: "2 HP Motor Servicing",
    category: "Motor",
    categorySlug: "motor",
    shortDescription:
      "Heavy-duty 2 HP motor inspection, winding repair, and starter contactor servicing.",
    price: 900,
    currency: "INR",
    unit: "Starting from",
    rating: "4.90",
    reviewsCount: "145+",
    badgeText: "Industrial grade",
    icon: "gauge",
    isPopular: false,
    isActive: true,
  },
  {
    id: "motor-004",
    name: "Water Pump Repair & Winding",
    category: "Motor",
    categorySlug: "motor",
    shortDescription:
      "Monoblock & submersible pump fault rectification, rewinding, and seal check.",
    price: 500,
    currency: "INR",
    unit: "Starting from",
    rating: "4.87",
    reviewsCount: "195+",
    badgeText: "Same-day support",
    icon: "gauge",
    isPopular: true,
    isActive: true,
  },

  // Industrial Services
  {
    id: "ind-001",
    name: "Industrial Panel, VFD & MCB Setup",
    category: "Industrial Services",
    categorySlug: "industrial",
    shortDescription:
      "3-phase distribution boards, VFD parameter setup, protection relays, and control panels.",
    price: 500,
    currency: "INR",
    unit: "Starting from",
    rating: "4.93",
    reviewsCount: "160+",
    badgeText: "Grade I Licensed",
    icon: "factory",
    isPopular: true,
    isActive: true,
  },
  {
    id: "ind-002",
    name: "Commercial & Factory Wiring Inspection",
    category: "Industrial Services",
    categorySlug: "industrial",
    shortDescription:
      "Megger insulation testing, earth resistance checks, armoured cable glanding & fault finding.",
    price: 350,
    currency: "INR",
    unit: "Starting from",
    rating: "4.91",
    reviewsCount: "210+",
    badgeText: "CEIG / KSEI Standards",
    icon: "shield",
    isPopular: false,
    isActive: true,
  },
  {
    id: "ind-003",
    name: "Electrical Wiring & Fault Troubleshooting",
    category: "Industrial Services",
    categorySlug: "industrial",
    shortDescription:
      "Phase sequence check, short-circuit diagnosis, load balancing, and preventive maintenance.",
    price: 250,
    currency: "INR",
    unit: "Starting from",
    rating: "4.92",
    reviewsCount: "510+",
    badgeText: "Certified safety check",
    icon: "shield",
    isPopular: false,
    isActive: true,
  },

  // Products Available
  {
    id: "prod-001",
    name: "Switch Replacement & Modular Units",
    category: "Products Available",
    categorySlug: "products",
    shortDescription:
      "Quality modular switches, fan regulators, and indicator points with installation.",
    price: 100,
    currency: "INR",
    unit: "Starting from",
    rating: "4.88",
    reviewsCount: "420+",
    badgeText: "Genuine accessories",
    icon: "plug",
    isPopular: true,
    isActive: true,
  },
  {
    id: "prod-002",
    name: "Plug & Power Socket Replacement",
    category: "Products Available",
    categorySlug: "products",
    shortDescription:
      "6A / 16A heavy-duty sockets for AC, geyser, kitchen appliances, and workshops.",
    price: 120,
    currency: "INR",
    unit: "Starting from",
    rating: "4.87",
    reviewsCount: "340+",
    badgeText: "Safe earthing check",
    icon: "package",
    isPopular: false,
    isActive: true,
  },
  {
    id: "prod-003",
    name: "LED & Ceiling Light Installation",
    category: "Products Available",
    categorySlug: "products",
    shortDescription:
      "LED panel lights, tube lights, surface fixtures, and outdoor floodlights.",
    price: 150,
    currency: "INR",
    unit: "Starting from",
    rating: "4.90",
    reviewsCount: "310+",
    badgeText: "Clean wiring finish",
    icon: "lightbulb",
    isPopular: false,
    isActive: true,
  },
];

export const popularServices: ElectricalService[] = allServices.filter(
  (s) => s.isPopular
);
