import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export async function Footer() {
  const t = await getTranslations("Home");

  return (
    <footer className="bg-carbon">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-grid py-8">

          <div className="flex items-center gap-4">
            <Logo size="sm" />

            <span className="type-meta text-neutral">
              {t("location")}
            </span>
          </div>

          <div className="type-meta flex items-center gap-2 text-acid">
            <span className="size-1.5 bg-acid" />
            System / Online
          </div>

          <span className="type-meta text-neutral">
            © {new Date().getFullYear()} Edgar Martínez
          </span>
        </div>
      </Container>
    </footer>
  );
}