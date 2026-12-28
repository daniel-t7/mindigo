"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useActiveTestStore } from "@/lib/store";
import { ProgressBar } from "@/_components/progress-bar";
import { QuestionRenderer } from "@/_components/question-renderer";
import { CodeBlock } from "@/_components/ui/code-block";
import { TestTimer } from "@/_components/test-timer";
import { Button } from "@/_components/ui/button";
import { SampleTag } from "@/_components/landing/ui";
import { toast } from "sonner";

export default function TakeTestPage() {
  const t = useTranslations("student.test");
  const tHero = useTranslations("landing.hero");
  const { testCode } = useParams<{ testCode: string }>();
  const router = useRouter();
  const session = useActiveTestStore((s) => s.session);
  const setAnswer = useActiveTestStore((s) => s.setAnswer);
  const nextQuestion = useActiveTestStore((s) => s.nextQuestion);
  const prevQuestion = useActiveTestStore((s) => s.prevQuestion);
  const endSession = useActiveTestStore((s) => s.endSession);
  const [submitting, setSubmitting] = useState(false);
  const leavingRef = useRef(false);

  useEffect(() => {
    if (leavingRef.current) return;
    if (!session || session.testCode !== testCode) {
      router.replace("/student/join");
    }
  }, [session, testCode, router]);

  const handleSubmit = useCallback(async () => {
    if (!session) return;

    const unanswered = session.questions.filter(
      (q) => !session.answers[q.id],
    );
    if (unanswered.length > 0) {
      toast.error(t("toastUnanswered", { count: unanswered.length }));
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testCode,
          studentName: session.studentName,
          answers: Object.entries(session.answers).map(([questionId, answer]) => ({
            questionId,
            answer,
          })),
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Failed to submit");
      }

      leavingRef.current = true;
      endSession();
      toast.success(t("toastSubmitted"));
      router.push("/student/results");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("toastFailed"));
      setSubmitting(false);
    }
  }, [session, testCode, endSession, router, t]);

  const handleExpire = useCallback(async () => {
    if (!session) return;

    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testCode,
          studentName: session.studentName,
          answers: Object.entries(session.answers).map(([questionId, answer]) => ({
            questionId,
            answer,
          })),
        }),
      });
    } catch {
      // submission attempted, proceed anyway
    }

    leavingRef.current = true;
    endSession();
    toast.error(t("toastTimeUp"));
    router.push("/student/results");
  }, [session, testCode, endSession, router, t]);

  if (!session) return null;

  const currentIndex = session.currentQuestionIndex;
  const total = session.questions.length;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const currentQuestion = session.questions[currentIndex];
  const answerValue = session.answers[currentQuestion?.id ?? ""] ?? "";
  const answeredCount = Object.keys(session.answers).length;

  function handleAnswerChange(value: string) {
    if (currentQuestion) {
      setAnswer(currentQuestion.id, value);
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-[1100px] flex-col px-5 py-6 sm:px-6 md:min-h-[calc(100vh-4rem)] lg:px-8 lg:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <h1 className="truncate text-base font-semibold tracking-[-0.01em] text-landing-ink sm:text-lg">
            {session.testTitle}
          </h1>
          <SampleTag className="shrink-0 font-mono uppercase">
            {tHero("codeLabel")} {testCode}
          </SampleTag>
        </div>
        <TestTimer
          startedAt={session.startedAt}
          timeLimitMinutes={session.timeLimitMinutes}
          onExpire={handleExpire}
          label={tHero("timeLeftLabel")}
        />
      </div>

      <div className="mb-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <div className="max-w-full overflow-x-auto pb-1">
          <ProgressBar
            total={total}
            current={currentIndex}
            answered={session.answers}
          />
        </div>
        <p className="shrink-0 font-mono text-[11px] text-landing-muted">
          {t("answeredCount", { answeredCount, total })}
        </p>
      </div>

      <div className="grid flex-1 items-start gap-4 lg:grid-cols-2 lg:gap-7">
        <div className="min-w-0 space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-landing-line bg-landing-paper p-5 shadow-[0_24px_60px_-46px_rgba(7,38,46,0.45)] sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-landing-line pb-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-muted">
                {t("questionLabel", { n: currentIndex + 1, total })}
              </span>
              <span className="font-mono text-[11px] font-medium text-landing-accent">
                {t("pts", { count: currentQuestion?.points ?? 1 })}
              </span>
            </div>
            <h2 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-landing-ink sm:text-xl">
              {currentQuestion?.text}
            </h2>
          </div>

          {currentQuestion?.imageUrl && (
            <div className="overflow-hidden rounded-2xl border border-landing-line bg-landing-paper">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentQuestion.imageUrl}
                alt="Question illustration"
                className="max-h-[320px] w-full object-contain"
              />
            </div>
          )}

          {currentQuestion?.codeBlock && (
            <CodeBlock
              language={currentQuestion.codeBlock.language}
              code={currentQuestion.codeBlock.code}
            />
          )}
        </div>

        <div className="min-w-0">
          <div className="rounded-2xl border border-landing-line bg-landing-paper p-5 shadow-[0_24px_60px_-46px_rgba(7,38,46,0.45)] sm:p-6">
            <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-muted">
              {t("yourAnswer")}
            </p>
            {currentQuestion && (
              <QuestionRenderer
                question={currentQuestion}
                value={answerValue}
                onChange={handleAnswerChange}
              />
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-landing-line pt-5">
        <Button
          variant="outline"
          size="lg"
          onClick={prevQuestion}
          disabled={isFirst}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t("previous")}
        </Button>

        {!isLast ? (
          <Button size="lg" onClick={nextQuestion}>
            {t("next")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button size="lg" onClick={handleSubmit} disabled={submitting}>
            <Check className="h-4 w-4" aria-hidden="true" />
            {submitting ? t("submitting") : t("submitTest")}
          </Button>
        )}
      </div>
    </div>
  );
}
