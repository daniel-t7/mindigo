"use client";

import { useTranslations } from "next-intl";
import { StaticPage } from "@/_components/landing/static-page";
import { ActionLink } from "@/_components/landing/ui";

export default function AboutPage() {
  const titleT = useTranslations("landing.footer");
  const t = useTranslations("landing.pages.about");

  return (
    <StaticPage title={titleT("productItems.2")}>
      <div className="space-y-6 text-[17px] leading-[1.75] text-landing-muted">
        <p className="text-xl leading-[1.55] text-landing-ink sm:text-[1.35rem]">
          {t("p1")}
        </p>
        <p>{t("p2")}</p>
        <p>{t("p3")}</p>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <ActionLink href="/how-it-works" variant="primary">
          {titleT("productItems.0")}
        </ActionLink>
        <ActionLink href="/pricing" variant="outline">
          {titleT("productItems.1")}
        </ActionLink>
      </div>
    </StaticPage>
  );
}
