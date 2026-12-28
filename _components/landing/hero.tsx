"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { Check, Clock, X } from "lucide-react";
import { ActionLink, SampleTag } from "@/_components/landing/ui";
import { cn } from "@/lib/utils";

export function Hero() {
  const t = useTranslations("landing.hero");
  const { isSignedIn, isLoaded } = useUser();

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="min-w-0 lg:col-span-6">
          <h1 className="text-[clamp(2.3rem,4.9vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-landing-ink">
            <span className="block">{t("heading1")}</span>
            <span className="landing-marker inline-block">{t("heading2")}</span>
            <span className="block">{t("heading3")}</span>
          </h1>

          <p className="mt-6 max-w-[35rem] text-[17px] leading-[1.65] text-landing-muted sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ActionLink
              href={isLoaded && isSignedIn ? "/teacher/create-test" : "/sign-up"}
              size="lg"
              className="sm:min-w-[164px]"
            >
              {t("createTest")}
            </ActionLink>
            <ActionLink
              href="/student/join"
              variant="outline"
              size="lg"
              className="sm:min-w-[164px]"
            >
              {t("takeTest")}
            </ActionLink>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}

function HeroDemo() {
  const t = useTranslations("landing.hero");
  const options = t.raw("options") as string[];
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const correct = selected === 0;

  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <div className="rounded-[28px] bg-landing-field p-3 sm:p-5 lg:p-6">
        <div className="overflow-hidden rounded-2xl border border-landing-line bg-landing-paper shadow-[0_24px_60px_-38px_rgba(7,38,46,0.5)]">
          <div className="flex items-center justify-between gap-3 border-b border-landing-line px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-landing-surface font-mono text-[11px] font-semibold text-landing-accent">
                Py
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-landing-ink">
                  {t("testTitle")}
                </p>
                <p className="truncate font-mono text-[11px] text-landing-muted">
                  {t("codeLabel")} K7M2QF
                  <span className="hidden sm:inline">
                    {" "}
                    &middot; {t("questionProgress", { n: 2, total: 5 })}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <SampleTag className="hidden sm:inline-flex">{t("sampleLabel")}</SampleTag>
              <span
                className="inline-flex items-center gap-1.5 rounded-lg border border-landing-line bg-landing-surface px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-landing-ink"
                title={t("timeLeftLabel")}
              >
                <Clock className="h-3.5 w-3.5 text-landing-accent" aria-hidden />
                <span className="sr-only">{t("timeLeftLabel")}: </span>
                {t("time")}
              </span>
            </div>
          </div>

          <div className="px-4 py-5 sm:px-5 sm:py-6">
            <div className="flex items-start justify-between gap-4">
              <p className="text-[15px] font-medium leading-snug text-landing-ink sm:text-base">
                {t("question")}
              </p>
              <span className="shrink-0 pt-0.5 font-mono text-[11px] text-landing-muted">
                {t("points", { count: 2 })}
              </span>
            </div>

            <pre className="mt-4 overflow-x-auto rounded-xl bg-[#08242d] p-4 font-mono text-[13px] leading-[1.7] text-[#dff4f7]">
              <code>
                <span className="text-[#ffd28a]">def</span> greet(name):
                {"\n    "}
                <span className="text-[#ffd28a]">return</span>{" "}
                <span className="text-[#b8f0c9]">&quot;Hello, &quot;</span> + name
                {"\n\n"}
                print(greet(<span className="text-[#b8f0c9]">&quot;Ани&quot;</span>))
              </code>
            </pre>

            <div
              role="group"
              aria-label={t("question")}
              className="mt-4 grid gap-2 sm:grid-cols-2"
            >
              {options.map((option, index) => {
                const letter = "ABCD"[index];
                const isSelected = selected === index;
                const isCorrect = index === 0;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelected(index)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex min-h-11 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent",
                      answered && isCorrect
                        ? "border-landing-accent bg-landing-accent/10 text-landing-ink"
                        : answered && isSelected
                          ? "border-[#c2594f] bg-[#c2594f]/10 text-landing-ink dark:border-[#ff9b8f] dark:bg-[#ff9b8f]/10"
                          : "border-landing-line bg-landing-paper text-landing-ink hover:border-landing-accent/50 hover:bg-landing-surface",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-landing-line font-mono text-[11px] font-semibold text-landing-muted",
                        isSelected && "border-landing-accent text-landing-accent",
                      )}
                    >
                      {letter}
                    </span>
                    <span className="flex-1">{option}</span>
                    {answered && isCorrect ? (
                      <Check className="h-4 w-4 shrink-0 text-landing-accent" aria-hidden />
                    ) : null}
                    {answered && isSelected && !isCorrect ? (
                      <X className="h-4 w-4 shrink-0 text-[#c2594f] dark:text-[#ff9b8f]" aria-hidden />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div aria-live="polite" className="mt-4 min-h-6">
              {answered ? (
                <p
                  className={cn(
                    "flex items-start gap-2 text-sm leading-snug",
                    correct ? "text-landing-ink" : "text-landing-muted",
                  )}
                >
                  {correct ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-landing-accent" aria-hidden />
                  ) : (
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#c2594f] dark:text-[#ff9b8f]" aria-hidden />
                  )}
                  <span>{correct ? t("correctFeedback") : t("wrongFeedback")}</span>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-landing-muted">{t("demoCaption")}</p>
    </div>
  );
}
