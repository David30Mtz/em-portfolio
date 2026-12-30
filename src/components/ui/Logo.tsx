import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "text-3xl",
  md: "text-4xl",
  lg: "text-6xl",
};

export function Logo({
  className,
  size = "md",
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Edgar Martínez — Home"
      className={cn(
        "inline-flex items-baseline font-display",
        "font-bold leading-none tracking-[-0.09em]",
        "transition-opacity hover:opacity-75",
        sizes[size],
        className
      )}
    >
      em<span className="text-acid">.</span>
    </Link>
  );
}