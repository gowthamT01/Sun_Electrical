"use client";

import type { ReactNode } from "react";

export interface FilterPillItem<T extends string = string> {
  label: string;
  value: T;
  count?: number;
  icon?: ReactNode;
}

interface FilterPillsProps<T extends string = string> {
  items: readonly FilterPillItem<T>[];
  selected: T;
  onChange: (value: T) => void;
  variant?: "pill" | "card";
}

/**
 * Reusable filter pill/tab bar for services, video formats, and topic filters.
 */
export function FilterPills<T extends string = string>({
  items,
  selected,
  onChange,
  variant = "pill",
}: FilterPillsProps<T>) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => {
        const isActive = selected === item.value;
        const baseClasses =
          variant === "card"
            ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer"
            : "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer";

        const stateClasses =
          variant === "card"
            ? isActive
              ? "bg-brand-accent text-white border-brand-accent"
              : "bg-brand-surface text-brand-text border-brand-border hover:bg-brand-surface-alt"
            : isActive
              ? "bg-brand-primary text-white border-brand-primary"
              : "bg-brand-surface text-brand-muted border-brand-border hover:bg-brand-surface-alt hover:text-brand-text";

        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(item.value)}
            className={`${baseClasses} ${stateClasses}`}
          >
            {item.icon}
            <span>{item.label}</span>
            {typeof item.count === "number" && (
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-brand-surface-alt text-brand-muted"
                }`}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
