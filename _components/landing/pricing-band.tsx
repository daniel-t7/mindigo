"use client";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { ActionLink, SampleTag } from "@/_components/landing/ui";

export function PricingBand() {
  const t = useTranslations("landing.pricing");
  const freeItems = t.raw("freeItems") as string[];
  const proItems = t.raw("proItems") as string[];

  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
              {t("heading")}
            </h2>
            <p className="mt-5 max-w-[30rem] text-[17px] leading-[1.65] text-landing-muted">
              {t("lead")}
            </p>

            <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-[clamp(3.5rem,7vw,5.25rem)] font-semibold leading-none tracking-[-0.055em] text-landing-ink">
                {t("price")}
              </span>
              <span className="text-sm text-landing-muted">{t("priceNote")}</span>
            </p>

            <div className="mt-8">
              <ActionLink href="/pricing" variant="outline" size="lg">
                {t("link")}
              </ActionLink>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-landing-line bg-landing-paper">
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-landing-ink">
                    {t("freeTitle")}
                  </h3>
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {freeItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug text-landing-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-landing-accent" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-landing-line bg-landing-surface p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-landing-ink">
                    {t("proTitle")}
                  </h3>
                  <SampleTag>{t("proBadge")}</SampleTag>
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {proItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug text-landing-muted">
                      <span
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-landing-muted/60"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
