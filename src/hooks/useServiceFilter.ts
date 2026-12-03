"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { ServiceCategorySlug } from "@/config/site";
import { ROUTES, buildServicesCategoryRoute } from "@/router";
import {
  filterServicesByCategory,
  type ServiceCategoryFilter,
} from "@/services";

const slugToCategory: Record<string, ServiceCategoryFilter> = {
  appliances: "Appliances",
  motor: "Motor",
  industrial: "Industrial Services",
  products: "Products Available",
};

const categoryToSlug: Record<ServiceCategoryFilter, ServiceCategorySlug | null> =
  {
    All: null,
    Appliances: "appliances",
    Motor: "motor",
    "Industrial Services": "industrial",
    "Products Available": "products",
  };

export function useServiceFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const param = searchParams.get("category");

  const selectedCategory: ServiceCategoryFilter =
    (param && slugToCategory[param]) || "All";

  const filteredServices = useMemo(
    () => filterServicesByCategory(selectedCategory),
    [selectedCategory]
  );

  function setCategory(category: ServiceCategoryFilter) {
    const slug = categoryToSlug[category];
    router.replace(slug ? buildServicesCategoryRoute(slug) : ROUTES.SERVICES, {
      scroll: false,
    });
  }

  return {
    selectedCategory,
    filteredServices,
    setCategory,
  };
}
