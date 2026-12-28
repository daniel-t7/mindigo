"use client";

import { useTranslations } from "next-intl";
import { StaticPage } from "@/_components/landing/static-page";

const STEPS = [
  { title: "step1Title", desc: "step1Desc" },
  { title: "step2Title", desc: "step2Desc" },
  { title: "step3Title", desc: "step3Desc" },
  { title: "step4Title", desc: "step4Desc" },
] as const;

export default function HowItWorksPage() {
  const titleT = useTranslations("landing.footer");
  const t = useTranslations("landing.pages.howItWorks");

  return (
    <StaticPage title={titleT("productItems.0")} width="wide">
      <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {STEPS.map((step) => (
          <li key={step.title} className="border-t border-landing-line pt-6">
            <h2 className="text-xl font-semibold tracking-[-0.015em] text-landing-ink">
              {t(step.title)}
            </h2>
            <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.7] text-landing-muted">
              {t(step.desc)}
            </p>
          </li>
        ))}
      </ol>
    </StaticPage>
  );
}
