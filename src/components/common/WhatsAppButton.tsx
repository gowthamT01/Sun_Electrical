import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/utils/formatCurrency";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "primary" | "secondary" | "compact";
  className?: string;
}

/**
 * Reusable WhatsApp action button using centralized site configuration.
 */
export function WhatsAppButton({
  message = `Hello ${siteConfig.name}, I would like to enquire about electrical services.`,
  label = "Chat on WhatsApp",
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, message);

  const styles = {
    primary:
      "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-accent text-white text-sm font-semibold hover:bg-brand-accent-hover transition-colors shadow-xs",
    secondary:
      "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-brand-text text-sm font-semibold hover:bg-brand-surface-alt transition-colors",
    compact:
      "inline-flex items-center justify-center px-4 py-1.5 rounded-lg border border-brand-border bg-brand-surface-alt text-brand-text font-semibold text-sm shadow-2xs hover:bg-brand-accent hover:border-brand-accent hover:text-white transition-colors",
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles} ${className}`.trim()}
    >
      {variant !== "compact" && (
        <MessageCircle
          className={`w-4 h-4 ${
            variant === "secondary" ? "text-brand-accent" : ""
          }`}
        />
      )}
      <span>{label}</span>
    </a>
  );
}
