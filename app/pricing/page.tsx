"use client";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { StaticPage } from "@/_components/landing/static-page";
import { ActionLink } from "@/_components/landing/ui";

const FREE_FEATURES = ["free1", "free2", "free3", "free4"] as const;
const PRO_FEATURES = ["pro1", "pro2", "pro3", "pro4"] as const;

export default function PricingPage() {
  const titleT = useTranslations("landing.footer");
  const t = useTranslations("landing.pages.pricing");
  const tClosing = useTranslations("landing.closing");

  return (
    <StaticPage title={titleT("productItems.1")} width="wide">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col rounded-2xl border border-landing-line bg-landing-paper p-6 shadow-[0_26px_65px_-48px_rgba(7,38,46,0.5)] sm:p-8">
          <h2 className="text-lg font-semibold tracking-[-0.01em] text-landing-ink">
            {t("freeTitle")}
          </h2>
          <p className="mt-4 text-[clamp(3rem,6vw,4rem)] font-semibold leading-none tracking-[-0.05em] text-landing-ink">
            {t("freePrice")}
          </p>
          <ul className="mt-6 space-y-3 border-t border-landing-line pt-6">
            {FREE_FEATURES.map((key) => (
              <li key={key} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-landing-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-landing-field text-landing-accent">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {t(key)}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-1 items-end">
            <ActionLink href="/sign-up" className="w-full">
              {tClosing("create")}
            </ActionLink>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-landing-line bg-landing-surface p-6 sm:p-8">
          <h2 className="text-lg font-semibold tracking-[-0.01em] text-landing-ink">
            {t("proTitle")}
          </h2>
          <p className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-landing-muted">
            {t("proPrice")}
          </p>
          <ul className="mt-6 space-y-3 border-t border-landing-line pt-6">
            {PRO_FEATURES.map((key) => (
              <li key={key} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-landing-muted">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-landing-paper text-landing-muted">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {t(key)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </StaticPage>
  );
}
