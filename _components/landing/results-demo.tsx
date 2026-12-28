"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, X } from "lucide-react";
import { SampleTag } from "@/_components/landing/ui";
import { cn } from "@/lib/utils";

interface Student {
  name: string;
  correct: boolean[];
}

interface QuestionRow {
  label: string;
  type: string;
  points: number;
}

function gradeFor(score: number) {
  if (score >= 13) return "A";
  if (score >= 10) return "B";
  if (score >= 7) return "C";
  return "D";
}

export function ResultsDemo() {
  const t = useTranslations("landing.results");
  const students = t.raw("students") as Student[];
  const questions = t.raw("questions") as QuestionRow[];
  const total = questions.reduce((sum, question) => sum + question.points, 0);

  const [active, setActive] = useState(0);
  const student = students[active];
  const score = student.correct.reduce(
    (sum, isCorrect, index) => sum + (isCorrect ? questions[index].points : 0),
    0,
  );
  const grade = gradeFor(score);

  return (
    <section id="results" className="scroll-mt-20 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="min-w-0 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink lg:col-span-6">
            {t("heading")}
          </h2>
          <p className="min-w-0 max-w-[34rem] text-[17px] leading-[1.65] text-landing-muted lg:col-span-6">
            {t("lead")}
          </p>
        </div>

        <div className="mt-12 min-w-0 overflow-hidden rounded-2xl border border-landing-line bg-landing-paper shadow-[0_28px_70px_-50px_rgba(7,38,46,0.45)] lg:mt-14">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-landing-line px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[15px] font-semibold text-landing-ink">{t("testTitle")}</h3>
                <SampleTag>{t("sampleLabel")}</SampleTag>
              </div>
              <p className="mt-1 font-mono text-[11px] text-landing-muted">
                {t("codeLabel")} {t("code")} &middot; {t("minutes")}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-mono text-[11px] text-landing-muted">{t("thresholdsLabel")}</p>
              <p className="mt-0.5 font-mono text-xs font-medium text-landing-ink">
                {t("thresholds")}
              </p>
            </div>
          </div>

          <div className="grid min-w-0 lg:grid-cols-[300px_minmax(0,1fr)]">
            <div className="min-w-0 border-b border-landing-line lg:border-b-0 lg:border-r">
              <p className="px-5 pb-2 pt-4 text-xs font-medium text-landing-muted sm:px-6">
                {t("studentsLabel")} &middot; {students.length}
              </p>
              <ul className="pb-2">
                {students.map((item, index) => {
                  const itemScore = item.correct.reduce(
                    (sum, isCorrect, qi) =>
                      sum + (isCorrect ? questions[qi].points : 0),
                    0,
                  );
                  const isActive = index === active;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-pressed={isActive}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 border-l-2 px-5 py-3 text-left transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-landing-accent sm:px-6",
                          isActive
                            ? "border-landing-accent bg-landing-surface"
                            : "border-transparent hover:bg-landing-surface/60",
                        )}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-landing-ink">
                            {item.name}
                          </span>
                          <span className="mt-0.5 block font-mono text-[11px] tabular-nums text-landing-muted">
                            {itemScore} / {total} {t("pointsUnit")}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold",
                            isActive
                              ? "border-landing-accent bg-landing-paper text-landing-accent"
                              : "border-landing-line text-landing-muted",
                          )}
                        >
                          {gradeFor(itemScore)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="min-w-0 p-5 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-landing-line pb-5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-landing-muted">
                    {t("breakdownLabel")}
                  </p>
                  <p className="mt-1 truncate text-lg font-semibold text-landing-ink">
                    {student.name}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-mono text-[11px] text-landing-muted">{t("totalLabel")}</p>
                    <p className="mt-0.5 text-sm font-medium tabular-nums text-landing-ink">
                      {score} / {total} {t("pointsUnit")}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="font-mono text-[11px] text-landing-muted">{t("gradeLabel")}</p>
                    <span
                      className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-landing-accent font-mono text-base font-semibold text-landing-accent-ink"
                      aria-label={`${t("gradeLabel")} ${grade}`}
                    >
                      {grade}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="mt-2 divide-y divide-landing-line">
                {questions.map((question, index) => {
                  const isCorrect = student.correct[index];
                  return (
                    <li
                      key={question.label}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-landing-ink">
                          {question.label}
                        </p>
                        <p className="mt-0.5 text-xs text-landing-muted">
                          {question.type} &middot; {question.points} {t("pointsUnit")}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span
                          className={cn(
                            "flex items-center gap-1.5 text-xs font-medium sm:text-sm",
                            isCorrect
                              ? "text-landing-accent"
                              : "text-[#b3473d] dark:text-[#ff9b8f]",
                          )}
                        >
                          {isCorrect ? (
                            <Check className="h-4 w-4" aria-hidden />
                          ) : (
                            <X className="h-4 w-4" aria-hidden />
                          )}
                          {isCorrect ? t("correct") : t("incorrect")}
                        </span>
                        <span className="w-11 text-right font-mono text-xs tabular-nums text-landing-muted">
                          +{isCorrect ? question.points : 0} {t("pointsUnit")}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
