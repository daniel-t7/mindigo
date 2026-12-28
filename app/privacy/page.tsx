"use client";

import { useTranslations } from "next-intl";
import { StaticPage } from "@/_components/landing/static-page";

const SECTIONS = [
  { title: "s1Title", desc: "s1Desc" },
  { title: "s2Title", desc: "s2Desc" },
  { title: "s3Title", desc: "s3Desc" },
  { title: "s4Title", desc: "s4Desc" },
  { title: "s5Title", desc: "s5Desc" },
] as const;

export default function PrivacyPage() {
  const titleT = useTranslations("landing.footer");
  const t = useTranslations("landing.pages.privacy");

  return (
    <StaticPage title={titleT("companyItems.2")}>
      <div className="divide-y divide-landing-line border-y border-landing-line">
        {SECTIONS.map((section, index) => (
          <section
            key={section.title}
            className="grid gap-2 py-6 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-8"
          >
            <h2 className="text-base font-semibold tracking-[-0.01em] text-landing-ink">
              <span className="mr-2 font-mono text-[11px] font-medium text-landing-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              {t(section.title)}
            </h2>
            <p className="text-[15px] leading-[1.75] text-landing-muted">
              {t(section.desc)}
            </p>
          </section>
        ))}
      </div>
    </StaticPage>
  );
}
