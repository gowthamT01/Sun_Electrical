import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    href: string;
  };
}

/**
 * Reusable section heading with optional eyebrow and right-aligned action link.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="block text-xs font-semibold uppercase tracking-wider text-brand-accent mb-1">
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-brand-text">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm text-brand-muted">{subtitle}</p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-brand-border bg-brand-surface text-xs font-semibold text-brand-text hover:bg-brand-surface-alt transition-colors self-start sm:self-auto shrink-0"
        >
          <span>{action.label}</span>
          <ArrowRight className="w-3.5 h-3.5 text-brand-accent" />
        </Link>
      )}
    </div>
  );
}
