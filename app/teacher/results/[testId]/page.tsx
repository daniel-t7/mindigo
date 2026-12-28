"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { ArrowLeft, Check, ClipboardList, X } from "lucide-react";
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

function parseThresholds(formulaJson: string | null): GradeThreshold[] {
  if (!formulaJson) return [];
  try {
    const parsed = JSON.parse(formulaJson);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function computeGrade(earned: number, total: number, formulaJson: string | null): string | null {
  const thresholds = parseThresholds(formulaJson);
  if (!thresholds.length) return null;
  let grade = thresholds[0].label;
  for (const t of thresholds) {
    if (earned >= t.minPoints) grade = t.label;
  }
  return grade;
}

function scoreVariant(score: number, total: number): "default" | "secondary" | "destructive" {
  if (score === total) return "default";
  if (score >= total / 2) return "secondary";
  return "destructive";
}

interface SubmissionSummary {
  id: string;
  studentName: string;
  score: number;
  totalQuestions: number;
  submittedAt: string;
  answers: AnswerDetail[];
}

interface TestInfo {
  id: string;
  title: string;
  timeLimitMinutes: number;
  code: string;
  scoringFormula: string | null;
}

export default function TestResultsPage() {
  const t = useTranslations("teacher.results");
  const { testId } = useParams<{ testId: string }>();
  const router = useRouter();
  const { isLoaded } = useUser();
  const [test, setTest] = useState<TestInfo | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoaded) return;
    Promise.all([
      fetch(`/api/tests/${testId}`).then((r) => r.json()),
      fetch(`/api/submissions?testId=${testId}`).then((r) => r.json()),
    ])
      .then(([testData, subsData]) => {
        if (testData.error) { setTest(null); return; }
        setTest(testData);
        setSubmissions(subsData.submissions ?? []);
      })
      .catch(() => setTest(null))
      .finally(() => setLoading(false));
  }, [testId, isLoaded]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1040px] px-5 py-10 sm:px-6 lg:py-14">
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

  if (!test) {
    return (
      <div className="mx-auto max-w-[1040px] px-5 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-landing-line bg-landing-paper px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-landing-ink">{t("notFound")}</h2>
          <Button className="mt-5" onClick={() => router.push("/teacher/dashboard")}>
            {t("backToDashboard")}
          </Button>
        </div>
      </div>
    );
  }

  const selectedSubmission = selectedStudent
    ? submissions.find((s) => s.studentName === selectedStudent)
    : null;

  const thresholdsText = parseThresholds(test.scoringFormula)
    .slice()
    .sort((a, b) => b.minPoints - a.minPoints)
    .map((threshold) => `${threshold.label} ≥ ${threshold.minPoints}`)
    .join(" · ");

  const selectedGrade = selectedSubmission
    ? computeGrade(selectedSubmission.score, selectedSubmission.totalQuestions, test.scoringFormula)
    : null;

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-10 sm:px-6 lg:py-14">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-accent">
            {t("testInfo", { code: test.code, minutes: test.timeLimitMinutes })}
          </p>
          <h1 className="mt-2 break-words text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
            {test.title}
          </h1>
        </div>
        <Button
          variant="outline"
          className="w-fit shrink-0"
          onClick={() => router.push("/teacher/dashboard")}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t("backToDashboard")}
        </Button>
      </div>

      {submissions.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-landing-line bg-landing-paper px-6 py-16 text-center sm:py-20">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-landing-field text-landing-accent">
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-landing-ink">{t("noResults")}</h2>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-landing-muted">
            {t("noResultsDescription")}
          </p>
        </div>
      ) : selectedSubmission ? (
        <div>
          <Button
            variant="ghost"
            className="-ml-3 mb-4 text-landing-muted hover:text-landing-ink"
            onClick={() => setSelectedStudent(null)}
          >
            {t("backToAllStudents")}
          </Button>

          <div className="overflow-hidden rounded-2xl border border-landing-line bg-landing-paper shadow-[0_26px_65px_-48px_rgba(7,38,46,0.5)]">
            <div className="flex flex-wrap items-end justify-between gap-5 border-b border-landing-line p-5 sm:p-7">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-landing-muted">
                  {new Date(selectedSubmission.submittedAt).toLocaleDateString()}
                </p>
                <h2 className="mt-1.5 break-words text-2xl font-semibold tracking-[-0.02em] text-landing-ink">
                  {selectedSubmission.studentName}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold leading-none tracking-[-0.04em] tabular-nums text-landing-ink">
                    {selectedSubmission.score}
                  </span>
                  <span className="font-mono text-sm text-landing-muted">
                    / {selectedSubmission.totalQuestions}
                  </span>
                </div>
                {selectedGrade ? (
                  <Badge className="px-3.5 py-2 text-sm font-semibold">
                    {t("grade", { grade: selectedGrade })}
                  </Badge>
                ) : null}
                <Badge
                  variant={scoreVariant(selectedSubmission.score, selectedSubmission.totalQuestions)}
                  className="px-3 py-2 text-sm"
                >
                  {Math.round(
                    (selectedSubmission.score / selectedSubmission.totalQuestions) * 100,
                  )}
                  %
                </Badge>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-muted">
                {t("answerBreakdown")}
              </h3>

              <ul className="mt-2 divide-y divide-landing-line">
                {selectedSubmission.answers.map((answer, idx) => (
                  <li key={answer.questionId} className="py-5 last:pb-0">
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
                          {t("studentAnswer", { answer: answer.answer || t("noAnswer") })}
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
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-landing-line bg-landing-paper shadow-[0_26px_65px_-48px_rgba(7,38,46,0.5)]">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-landing-line px-5 py-4 sm:px-6">
            <p className="text-sm font-medium text-landing-ink">
              {t("submissions", { count: submissions.length })}
            </p>
            {thresholdsText ? (
              <p className="font-mono text-xs font-medium text-landing-muted">{thresholdsText}</p>
            ) : null}
          </div>

          <ul className="divide-y divide-landing-line">
            {submissions.map((sub) => {
              const grade = computeGrade(sub.score, sub.totalQuestions, test.scoringFormula);
              return (
                <li key={sub.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedStudent(sub.studentName)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors outline-none hover:bg-landing-surface/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-landing-accent sm:px-6"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-medium text-landing-ink">
                        {sub.studentName}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-landing-muted">
                        {new Date(sub.submittedAt).toLocaleDateString()}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="hidden text-sm font-medium tabular-nums text-landing-ink min-[420px]:inline">
                        {sub.score} / {sub.totalQuestions}
                      </span>
                      {grade ? (
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-landing-accent/45 bg-landing-field font-mono text-sm font-semibold text-landing-accent">
                          {grade}
                        </span>
                      ) : null}
                      <Badge variant={scoreVariant(sub.score, sub.totalQuestions)}>
                        {Math.round((sub.score / sub.totalQuestions) * 100)}%
                      </Badge>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
