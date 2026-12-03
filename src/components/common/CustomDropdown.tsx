"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";

export interface DropdownOption<T extends string = string> {
  label: string;
  value: T;
  description?: string;
  href?: string;
  icon?: ReactNode;
}

interface CustomDropdownBaseProps<T extends string = string> {
  label: string;
  options: readonly DropdownOption<T>[];
  icon?: ReactNode;
  triggerMode?: "click" | "hover";
  align?: "left" | "right";
  menuWidthClass?: string;
  triggerClassName?: string;
  isActive?: boolean;
  footerAction?: {
    label: string;
    href: string;
  };
}

interface CustomDropdownSelectProps<T extends string = string>
  extends CustomDropdownBaseProps<T> {
  mode?: "select";
  selectedValue?: T;
  onSelect?: (value: T, option: DropdownOption<T>) => void;
}

interface CustomDropdownMenuProps<T extends string = string>
  extends CustomDropdownBaseProps<T> {
  mode: "menu";
  selectedValue?: T;
  onSelect?: (value: T, option: DropdownOption<T>) => void;
}

export type CustomDropdownProps<T extends string = string> =
  | CustomDropdownSelectProps<T>
  | CustomDropdownMenuProps<T>;

/**
 * Reusable accessible dropdown supporting both navigation menus
 * (e.g. Navbar Services) and selectable option lists (e.g. Service Area / Filters).
 */
export function CustomDropdown<T extends string = string>({
  label,
  options,
  icon,
  mode = "menu",
  triggerMode = "click",
  align = "left",
  menuWidthClass = "w-72",
  triggerClassName = "",
  isActive = false,
  selectedValue,
  onSelect,
  footerAction,
}: CustomDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === selectedValue);
  const displayLabel =
    mode === "select" && selectedOption ? selectedOption.label : label;

  const hoverHandlers =
    triggerMode === "hover"
      ? {
          onMouseEnter: () => setOpen(true),
          onMouseLeave: () => setOpen(false),
        }
      : {};

  return (
    <div ref={containerRef} className="relative" {...hoverHandlers}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((prev) => !prev)}
        className={
          triggerClassName ||
          `inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg border border-brand-border bg-brand-surface text-sm font-medium transition-colors cursor-pointer ${
            isActive || open
              ? "text-brand-accent border-brand-accent"
              : "text-brand-text hover:bg-brand-surface-alt"
          }`
        }
      >
        <span className="flex items-center gap-2 truncate">
          {icon}
          <span className="truncate">{displayLabel}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
            open ? "rotate-180 text-brand-accent" : "text-brand-subtle"
          }`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          className={`absolute ${
            align === "right" ? "right-0" : "left-0"
          } top-full pt-2 ${menuWidthClass} z-50`}
        >
          <div className="rounded-2xl bg-brand-bg border border-brand-border shadow-lg p-2 space-y-1">
            {options.map((option) => {
              const isSelected = selectedValue === option.value;
              const content = (
                <>
                  {option.icon && (
                    <span className="w-9 h-9 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center shrink-0 group-hover/item:border-brand-accent/40 group-hover/item:bg-brand-accent-soft transition-colors">
                      {option.icon}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block text-sm font-semibold transition-colors ${
                        isSelected
                          ? "text-brand-accent"
                          : "text-brand-text group-hover/item:text-brand-accent"
                      }`}
                    >
                      {option.label}
                    </span>
                    {option.description && (
                      <span className="block text-xs text-brand-muted leading-snug mt-0.5">
                        {option.description}
                      </span>
                    )}
                  </div>
                  {mode === "select" && isSelected && (
                    <Check className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                  )}
                </>
              );

              if (option.href) {
                return (
                  <Link
                    key={option.value}
                    role="menuitem"
                    href={option.href}
                    onClick={() => {
                      onSelect?.(option.value, option);
                      setOpen(false);
                    }}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-surface transition-colors group/item"
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={option.value}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelect?.(option.value, option);
                    setOpen(false);
                  }}
                  className="w-full text-left flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-surface transition-colors group/item cursor-pointer"
                >
                  {content}
                </button>
              );
            })}

            {footerAction && (
              <div className="pt-1 mt-1 border-t border-brand-border">
                <Link
                  href={footerAction.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 rounded-lg text-xs font-semibold text-brand-accent hover:bg-brand-accent-soft transition-colors text-center"
                >
                  {footerAction.label}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
