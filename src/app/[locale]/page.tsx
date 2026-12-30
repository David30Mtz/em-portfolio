import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";

import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { HomeMotion } from "@/components/motion/HomeMotion";

import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Capabilities } from "@/components/sections/Capabilities";
import { About } from "@/components/sections/About";
import { CreativeLab } from "@/components/sections/CreativeLab";
import { Contact } from "@/components/sections/Contact";

type HomePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function HomePage({
  params,
}: HomePageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <CinematicIntro>
      <HomeMotion key={locale}>
        <Hero />

        <SelectedWork locale={locale} />

        <Capabilities locale={locale} />

        <About locale={locale} />

        <CreativeLab locale={locale} />

        <Contact locale={locale} />
      </HomeMotion>
    </CinematicIntro>
  );
}