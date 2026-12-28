"use client";

import { useTranslations } from "next-intl";

interface Step {
  title: string;
  text: string;
  chip: string;
}

export function HowItWorks() {
  const t = useTranslations("landing.howItWorks");
  const steps = t.raw("steps") as Step[];

  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink lg:col-span-5">
            {t("heading")}
          </h2>
          <p className="max-w-[36rem] text-[17px] leading-[1.65] text-landing-muted lg:col-span-7">
            {t("lead")}
          </p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex h-full flex-col border-t border-landing-line pt-7">
              <span
                className="absolute -top-3 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-landing-line bg-landing font-mono text-[11px] font-semibold text-landing-accent"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-landing-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-landing-muted">
                {step.text}
              </p>
              <div className="mt-auto self-start pt-5">
                <span className="inline-flex items-center rounded-lg border border-landing-line bg-landing-paper px-2.5 py-1.5 font-mono text-[11px] font-medium text-landing-ink">
                  {step.chip}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
