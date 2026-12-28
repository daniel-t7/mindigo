"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Check, ClipboardList, X } from "lucide-react";
import { useActiveTestStore } from "@/lib/store";
import { Button } from "@/_components/ui/button";
import { Badge } from "@/_components/ui/badge";
import { CodeBlock } from "@/_components/ui/code-block";

interface AnswerDetail {
  questionId: string;
  questionText: string;
  questionType: string;
  answer: string;
  correctAnswer: string;
  isCorrect: boolean;
  imageUrl: string | null;
  codeBlock: { language: string; code: string } | null;
  points: number;
}

interface GradeThreshold {
  minPoints: number;
  label: string;
}

interface ResultData {
  testTitle: string;
  score: number;
  totalQuestions: number;
  submittedAt: string;
  answers: AnswerDetail[];
  scoringFormula: string | null;
}

function computeGrade(earned: number, total: number, formulaJson: string | null): string | null {
  if (!formulaJson) return null;
  try {
    const thresholds: GradeThreshold[] = JSON.parse(formulaJson);
    if (!thresholds.length) return null;
    let grade = thresholds[0].label;
    for (const t of thresholds) {
      if (earned >= t.minPoints) grade = t.label;
    }
    return grade;
  } catch {
    return null;
  }
}

export default function StudentResultsPage() {
  const t = useTranslations("student.results");
  const locale = useLocale();
  const router = useRouter();
  const session = useActiveTestStore((s) => s.session);
  const lastResult = useActiveTestStore((s) => s.lastResult);
  const context = session ?? lastResult;
  const [result, setResult] = useState<ResultData | null | "fetching">("fetching");

  useEffect(() => {
    if (!context) return;

    fetch(`/api/submissions/latest?testCode=${context.testCode}&studentName=${encodeURIComponent(context.studentName)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => setResult({
        testTitle: data.testTitle,
        score: data.score,
        totalQuestions: data.totalQuestions,
        submittedAt: data.submittedAt,
        answers: data.answers,
        scoringFormula: data.scoringFormula,
      }))
      .catch(() => setResult(null));
  }, [context]);

  if (result === "fetching") {
    if (!context) {
      return (
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-landing-field text-landing-accent">
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-xl font-semibold text-landing-ink">{t("noSession")}</h2>
          <Button className="mt-5" onClick={() => router.push("/student/join")}>
            {t("joinTest")}
          </Button>
        </div>
      );
    }
    return (
      <div className="mx-auto max-w-[960px] px-5 py-10 sm:px-6 lg:py-14">
        <div className="flex items-center gap-3 rounded-2xl border border-landing-line bg-landing-paper px-5 py-4 text-sm text-landing-muted">
          <span
            className="h-4 w-4 rounded-full border-2 border-landing-line border-t-landing-accent motion-safe:animate-spin"
            aria-hidden="true"
          />
          <p role="status">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-landing-field text-landing-accent">
          <ClipboardList className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-xl font-semibold text-landing-ink">{t("noResults")}</h2>
        <Button className="mt-5" onClick={() => router.push("/student/join")}>
          {t("joinAnotherTest")}
        </Button>
      </div>
    );
  }

  const grade = computeGrade(result.score, result.totalQuestions, result.scoringFormula);
  const percentage = result.totalQuestions > 0
    ? Math.round((result.score / result.totalQuestions) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-[960px] px-5 py-10 sm:px-6 lg:py-14">
      <div className="mb-8">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-accent">
          {t("submittedOn", {
            date: new Date(result.submittedAt).toLocaleDateString(
              locale === "bg" ? "bg-BG" : "en-US",
              { dateStyle: "long" },
            ),
          })}
        </p>
        <h1 className="mt-2 break-words text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
          {result.testTitle}
        </h1>
      </div>

      <div className="overflow-hidden rounded-2xl border border-landing-line bg-landing-paper shadow-[0_26px_65px_-48px_rgba(7,38,46,0.5)]">
        <div className="flex flex-wrap items-center justify-between gap-6 p-6 sm:p-8">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1">
              <span className="text-[clamp(3.5rem,9vw,5.5rem)] font-semibold leading-none tracking-[-0.055em] tabular-nums text-landing-ink">
                {percentage}
              </span>
              <span className="text-2xl font-semibold text-landing-muted">%</span>
            </div>
            <p className="mt-3 text-sm text-landing-muted">
              {t("points", { score: result.score, totalQuestions: result.totalQuestions })}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:items-end">
            {grade && (
              <span className="inline-flex items-center rounded-xl bg-landing-accent px-4 py-2 font-mono text-base font-semibold text-landing-accent-ink">
                {t("grade", { grade })}
              </span>
            )}
            <Badge
              variant={
                percentage === 100
                  ? "default"
                  : percentage >= 60
                    ? "secondary"
                    : percentage >= 40
                      ? "outline"
                      : "destructive"
              }
              className="px-3 py-1.5 text-sm"
            >
              {percentage >= 80
                ? t("excellent")
                : percentage >= 60
                  ? t("goodJob")
                  : percentage >= 40
                    ? t("keepPracticing")
                    : t("needsImprovement")}
            </Badge>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-landing-ink">
          {t("answerReview")}
        </h2>

        <ul className="mt-4 divide-y divide-landing-line overflow-hidden rounded-2xl border border-landing-line bg-landing-paper shadow-[0_26px_65px_-48px_rgba(7,38,46,0.5)]">
          {result.answers.map((answer, idx) => (
            <li key={answer.questionId} className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-landing-ink">
                  {t("questionLabel", { n: idx + 1, text: answer.questionText })}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-[11px] text-landing-muted">
                    {t("pts", { count: answer.points })}
                  </span>
                  <span
                    className={
                      answer.isCorrect
                        ? "flex items-center gap-1.5 text-sm font-medium text-landing-accent"
                        : "flex items-center gap-1.5 text-sm font-medium text-[#b3473d] dark:text-[#ff9b8f]"
                    }
                  >
                    {answer.isCorrect ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4" aria-hidden="true" />
                    )}
                    {answer.isCorrect ? t("correct") : t("incorrect")}
                  </span>
                </div>
              </div>

              <div className="mt-3 space-y-3">
                {answer.imageUrl && (
                  <div className="overflow-hidden rounded-xl border border-landing-line bg-landing-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={answer.imageUrl}
                      alt="Question illustration"
                      className="max-h-48 w-full object-contain"
                    />
                  </div>
                )}
                {answer.codeBlock && (
                  <CodeBlock
                    language={answer.codeBlock.language}
                    code={answer.codeBlock.code}
                  />
                )}
                <div className="space-y-2">
                  <p className="rounded-xl border border-landing-line bg-landing-surface px-3.5 py-2.5 text-sm leading-relaxed text-landing-ink">
                    {t("yourAnswer", { answer: answer.answer || t("noAnswer") })}
                  </p>
                  {!answer.isCorrect && (
                    <p className="rounded-xl border border-landing-accent/30 bg-landing-field px-3.5 py-2.5 text-sm leading-relaxed text-landing-ink">
                      {t("correctAnswer", { answer: answer.correctAnswer })}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex justify-center">
        <Button variant="outline" size="lg" onClick={() => router.push("/student/join")}>
          {t("joinAnotherTest")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
