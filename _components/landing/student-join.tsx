"use client";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { ActionLink } from "@/_components/landing/ui";

export function StudentJoin() {
  const t = useTranslations("landing.studentJoin");
  const points = t.raw("points") as string[];
  const code = "K7M2QF";

  return (
    <section id="students" className="scroll-mt-20 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
            <span className="block">{t("heading1")}</span>
            <span className="landing-marker inline-block">{t("heading2")}</span>
          </h2>

          <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.65] text-landing-muted">
            {t("lead")}
          </p>

          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] leading-relaxed text-landing-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-landing-field text-landing-accent">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ActionLink href="/student/join" size="lg">
              {t("action")}
            </ActionLink>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <figure className="mx-auto w-full max-w-[520px]">
            <div
              className="rounded-[28px] bg-landing-field p-3 sm:p-5"
              aria-hidden="true"
            >
              <div className="rounded-2xl border border-landing-line bg-landing-paper p-5 shadow-[0_24px_60px_-38px_rgba(7,38,46,0.5)] sm:p-6">
                <p className="text-sm font-semibold text-landing-ink">{t("mock.title")}</p>

                <div className="mt-5">
                  <p className="text-xs font-medium text-landing-muted">
                    {t("mock.codeLabel")}
                  </p>
                  <div className="mt-2 grid grid-cols-6 gap-2">
                    {code.split("").map((char, index) => (
                      <span
                        key={`${char}-${index}`}
                        className="flex h-11 items-center justify-center rounded-lg border border-landing-accent/50 bg-landing-surface font-mono text-base font-semibold text-landing-ink sm:h-12 sm:text-lg"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium text-landing-muted">
                    {t("mock.nameLabel")}
                  </p>
                  <div className="mt-2 flex h-12 items-center rounded-lg border border-landing-line bg-landing-paper px-3 text-sm text-landing-muted">
                    {t("mock.namePlaceholder")}
                  </div>
                </div>

                <div className="mt-5 flex h-11 items-center justify-center rounded-xl bg-landing-accent text-sm font-medium text-landing-accent-ink">
                  {t("mock.start")}
                </div>
              </div>
            </div>
            <figcaption className="mt-3 text-center text-xs text-landing-muted">
              {t("mock.caption")}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
