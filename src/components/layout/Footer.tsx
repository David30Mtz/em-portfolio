import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export async function Footer() {
  const home = await getTranslations("Home");
  const t = await getTranslations("Footer");

  return (
    <footer className="border-t border-grid bg-carbon">
      <Container>
        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <Logo size="sm" />

            <span className="type-meta text-neutral">
              {home("location")}
            </span>
          </div>

          <div className="type-meta flex items-center gap-2 text-acid">
            <span
              aria-hidden="true"
              className="size-1.5 bg-acid"
            />

            {t("status")}
          </div>

          <span className="type-meta text-neutral">
            © {new Date().getFullYear()} Edgar Martínez
          </span>
        </div>
      </Container>
    </footer>
  );
}