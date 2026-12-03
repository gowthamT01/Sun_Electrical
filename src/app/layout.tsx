import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { colors } from "@/config/colors";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | Electrical, Appliance & Motor Services in Mysore`,
  description: siteConfig.heroDescription,
  icons: {
    icon: "/images/sun-electrical-logo.png",
    shortcut: "/images/sun-electrical-logo.png",
    apple: "/images/sun-electrical-logo.png",
  },
  keywords: [
    "SUN Electrical Mysore",
    "Electrician in Mysore",
    "Appliance Repair Mysore",
    "Motor Repair Mysore",
    "Electrical Installation Karnataka",
  ],
};

const themeStyle = {
  "--brand-primary": colors.primary,
  "--brand-accent": colors.accent,
  "--brand-accent-hover": colors.accentHover,
  "--brand-accent-soft": colors.accentSoft,
  "--brand-bg": colors.background,
  "--brand-surface": colors.surface,
  "--brand-surface-alt": colors.surfaceAlt,
  "--brand-border": colors.border,
  "--brand-text": colors.text,
  "--brand-muted": colors.muted,
  "--brand-subtle": colors.subtle,
  "--brand-success": colors.success,
  "--brand-success-soft": colors.successSoft,
  "--brand-danger": colors.danger,
} as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable} style={themeStyle}>
      <body className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
