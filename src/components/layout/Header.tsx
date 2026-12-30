"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { Link, usePathname } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/cn";

const navigation = [
  { key: "work", href: "/#selected-work" },
  { key: "about", href: "/#about" },
  { key: "lab", href: "/#creative-lab" },
  { key: "contact", href: "/#contact" },
] as const;

export function Header() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string) {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  return (
    <header className="relative z-50 bg-carbon">
      <Container>
        <div className="flex min-h-20 items-center justify-between border-b border-grid">

          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navigation.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                aria-current={
                  isActive(href) ? "page" : undefined
                }
                className={cn(
                  "group relative py-2 text-sm font-medium",
                  "transition-colors hover:text-acid",
                  isActive(href)
                    ? "text-acid"
                    : "text-ivory"
                )}
              >
                {t(key)}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px",
                    "origin-left bg-acid transition-transform",
                    isActive(href)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <LanguageSwitcher />

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex size-11 items-center justify-center border border-grid md:hidden"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-b border-grid py-8 md:hidden"
          >
            {navigation.map(({ key, href }, index) => (
              <Link
                key={key}
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  isActive(href) ? "page" : undefined
                }
                className={cn(
                  "flex items-center justify-between",
                  "border-b border-grid py-5",
                  "font-display text-3xl font-semibold",
                  isActive(href)
                    ? "text-acid"
                    : "text-ivory"
                )}
              >
                <span className="flex items-center gap-4">
                  <span className="type-meta text-neutral">
                    0{index + 1}
                  </span>

                  {t(key)}
                </span>

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 text-acid"
                />
              </Link>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}