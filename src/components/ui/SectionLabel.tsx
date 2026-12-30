import { cn } from "@/lib/cn";

type SectionLabelProps = {
  index: string;
  label: string;
  className?: string;
  theme?: "dark" | "light";
};

export function SectionLabel({
  index,
  label,
  className,
  theme = "dark",
}: SectionLabelProps) {
  const light = theme === "light";

  return (
    <div
      className={cn(
        "type-meta flex items-center gap-3",
        light ? "text-carbon" : "text-ivory",
        className
      )}
    >
      <span className={light ? "text-carbon" : "text-acid"}>
        {index}
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "h-px w-6",
          light ? "bg-carbon" : "bg-acid"
        )}
      />

      <span>{label}</span>

      <span
        aria-hidden="true"
        className={cn(
          "h-px flex-1",
          light ? "bg-carbon/20" : "bg-grid"
        )}
      />
    </div>
  );
}