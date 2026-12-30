"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav
      aria-label="Language / Idioma"
      className="type-meta flex items-center gap-3"
    >
      {(["es", "en"] as const).map((language, index) => (
        <div
          key={language}
          className="flex items-center gap-3"
        >
          {index > 0 && (
            <span
              aria-hidden="true"
              className="text-neutral"
            >
              /
            </span>
          )}

          <Link
            href={pathname}
            locale={language}
            hrefLang={language}
            lang={language}
            aria-current={
              locale === language ? "page" : undefined
            }
            aria-label={
              language === "es" ? "Español" : "English"
            }
            className={cn(
              "transition-colors hover:text-acid",
              locale === language
                ? "text-acid"
                : "text-neutral"
            )}
          >
            {language.toUpperCase()}
          </Link>
        </div>
      ))}
    </nav>
  );
}