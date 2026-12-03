import type { ServiceCategorySlug } from "@/config/site";

export const ROUTES = {
  HOME: "/",
  SERVICES: "/services",
  ABOUT: "/about",
  YOUTUBE: "/youtube",
  CONTACT: "/#contact",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export function buildServicesCategoryRoute(slug: ServiceCategorySlug): string {
  return `${ROUTES.SERVICES}?category=${slug}`;
}

export function isRouteActive(pathname: string, route: AppRoute): boolean {
  if (route === ROUTES.HOME) {
    return pathname === ROUTES.HOME;
  }
  if (route === ROUTES.CONTACT) {
    return false;
  }
  return pathname === route || pathname.startsWith(`${route}/`);
}
