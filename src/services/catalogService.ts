import { allServices, popularServices, type ElectricalService } from "@/data/services";

export type ServiceCategoryFilter =
  | "All"
  | "Appliances"
  | "Motor"
  | "Industrial Services"
  | "Products Available";

/**
 * Service catalog accessors.
 * Isolated here so switching from static data to Supabase/API later requires no UI changes.
 */
export function getAllActiveServices(): ElectricalService[] {
  return allServices.filter((service) => service.isActive);
}

export function getPopularServices(): ElectricalService[] {
  return popularServices.filter((service) => service.isActive);
}

export function filterServicesByCategory(
  category: ServiceCategoryFilter
): ElectricalService[] {
  const active = getAllActiveServices();
  if (category === "All") {
    return active;
  }
  return active.filter((service) => service.category === category);
}
