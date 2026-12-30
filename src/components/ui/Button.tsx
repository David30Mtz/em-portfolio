import type { ComponentPropsWithoutRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "text";

export function buttonStyles(
  variant: ButtonVariant = "primary"
) {
  return cn(
    "group inline-flex items-center justify-center gap-8",
    "font-display text-sm font-semibold",
    "transition-colors duration-200",
    "disabled:pointer-events-none disabled:opacity-40",
    {
      "min-h-12 rounded-acid bg-acid px-6 text-carbon hover:bg-ivory":
        variant === "primary",

      "min-h-12 rounded-acid border border-neutral px-6 text-ivory hover:border-acid hover:text-acid":
        variant === "secondary",

      "gap-3 py-2 text-acid hover:text-ivory":
        variant === "text",
    }
  );
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  showArrow?: boolean;
};

export function Button({
  children,
  className,
  variant = "primary",
  showArrow = true,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonStyles(variant), className)}
      {...props}
    >
      {children}

      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </button>
  );
}