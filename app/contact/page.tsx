"use client";

import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { StaticPage } from "@/_components/landing/static-page";

export default function ContactPage() {
  const titleT = useTranslations("landing.footer");
  const t = useTranslations("landing.pages.contact");

  return (
    <StaticPage title={titleT("companyItems.0")}>
      <p className="max-w-[52ch] text-xl leading-[1.55] text-landing-ink sm:text-[1.35rem]">
        {t("description")}
      </p>

      <a
        href={`mailto:${t("email")}`}
        className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-landing-line bg-landing-paper px-4 py-3.5 text-base font-medium text-landing-ink shadow-[0_22px_55px_-44px_rgba(7,38,46,0.45)] transition-colors hover:border-landing-accent/60 hover:bg-landing-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-landing-field text-landing-accent">
          <Mail className="h-4 w-4" aria-hidden="true" />
        </span>
        {t("email")}
      </a>
    </StaticPage>
  );
}
