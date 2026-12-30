import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  variant?: "default" | "dark" | "acid";
  size?: "sm" | "md" | "lg";
  showName?: boolean;
};

const sizes = {
  sm: "h-6",
  md: "h-9 md:h-11",
  lg: "h-14 md:h-20",
};

const colors = {
  default: {
    mark: "var(--color-ivory)",
    accent: "var(--color-acid)",
    text: "text-ivory",
  },
  dark: {
    mark: "var(--color-carbon)",
    accent: "var(--color-carbon)",
    text: "text-carbon",
  },
  acid: {
    mark: "var(--color-acid)",
    accent: "var(--color-ivory)",
    text: "text-acid",
  },
};

export function Logo({
  className,
  variant = "default",
  size = "md",
  showName = false,
}: LogoProps) {
  const color = colors[variant];

  return (
    <Link
      href="/"
      aria-label="Edgar Martínez"
      className={cn(
        "group inline-flex shrink-0 items-center gap-4",
        color.text,
        className
      )}
    >
      <svg
        viewBox="-5 -15 195 135"
        fill="none"
        aria-hidden="true"
        className={cn(
          "w-auto overflow-visible",
          sizes[size]
        )}
      >
        <path
          d="M65 0H0V104H65V86H18V61H54V43H18V18H65Z"
          fill={color.mark}
          className="transition-transform duration-500 ease-cinematic motion-safe:group-hover:-translate-x-1"
        />

        <path
          d="M83 104V0H101L133 47L165 0H183V104H165V31L133 78L101 31V104Z"
          fill={color.mark}
          className="transition-transform duration-500 ease-cinematic motion-safe:group-hover:translate-x-1"
        />

        <path
          d="M69 117L94 -13"
          stroke={color.accent}
          strokeWidth="5"
          className="origin-center transition-transform duration-500 ease-cinematic motion-safe:group-hover:scale-110"
        />
      </svg>

      {showName && (
        <span className="flex flex-col font-display text-xs font-bold leading-tight tracking-[-0.035em]">
          <span>EDGAR</span>
          <span>MARTÍNEZ</span>
        </span>
      )}
    </Link>
  );
}