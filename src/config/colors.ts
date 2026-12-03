/**
 * Centralized White & Beige Color Theme Configuration for SUN Electrical.
 *
 * Page background is pure White (#FFFFFF), while cards, buttons, pills,
 * containers, and UI surfaces use a cohesive Warm Beige palette.
 *
 * Update values here to retheme the entire website from one place.
 */
export const colors = {
  primary: "#1F1A14",
  secondary: "#A67C46",
  accent: "#A67C46",
  accentHover: "#8B6434",
  accentSoft: "#F5EFE6",
  background: "#FFFFFF",
  surface: "#F5EFE6",
  surfaceAlt: "#EDE3D2",
  border: "#E2D5C1",
  text: "#1F1A14",
  muted: "#5C5346",
  subtle: "#827667",
  success: "#15803D",
  successSoft: "#ECFDF3",
  danger: "#DC2626",
} as const;

export type ColorToken = keyof typeof colors;
export default colors;
