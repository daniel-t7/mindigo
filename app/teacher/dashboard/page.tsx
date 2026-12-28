"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  BarChart3,
  Clock,
  FileText,
  ListChecks,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "@/_components/ui/button";
import { SampleTag } from "@/_components/landing/ui";
import { toast } from "sonner";

interface TestSummary {
  id: string;
  title: string;
  timeLimitMinutes: number;
  code: string;
  createdAt: string;
  questionCount: number;
}

export default function TeacherDashboard() {
  const t = useTranslations("teacher.dashboard");
  const { isLoaded } = useUser();
  const [tests, setTests] = useState<TestSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;
    fetch("/api/tests")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setTests(Array.isArray(data) ? data : []))
      .catch(() => setTests([]))
      .finally(() => setLoading(false));
  }, [isLoaded]);

  async function handleDelete(testId: string, title: string) {
    if (!window.confirm(t("confirmDelete", { title }))) return;

    try {
      const res = await fetch(`/api/tests/${testId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setTests((prev) => prev.filter((t) => t.id !== testId));
      toast.success(t("toastDeleted"));
    } catch {
      toast.error(t("toastDeleteFailed"));
    }
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
            <span className="landing-marker inline-block">{t("title")}</span>
          </h1>
          <p className="mt-3 max-w-[34rem] text-[17px] leading-[1.65] text-landing-muted">
            {t("subtitle")}
          </p>
        </div>
        <Button asChild size="lg" className="w-fit shrink-0">
          <Link href="/teacher/create-test">
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t("createNewTest")}
          </Link>
        </Button>
      </div>

      <div className="mt-10 sm:mt-12">
        {loading ? (
          <div>
            <p className="sr-only" role="status">
              {t("loading")}
            </p>
            <div
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              aria-hidden="true"
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-landing-line bg-landing-paper p-6"
                >
                  <div className="h-5 w-2/3 rounded bg-landing-surface motion-safe:animate-pulse" />
                  <div className="mt-4 h-6 w-28 rounded-md bg-landing-surface motion-safe:animate-pulse" />
                  <div className="mt-5 h-4 w-1/2 rounded bg-landing-surface motion-safe:animate-pulse" />
                  <div className="mt-2 h-4 w-2/5 rounded bg-landing-surface motion-safe:animate-pulse" />
                  <div className="mt-6 flex gap-2 border-t border-landing-line pt-4">
                    <div className="h-9 flex-1 rounded-xl bg-landing-surface motion-safe:animate-pulse" />
                    <div className="h-9 flex-1 rounded-xl bg-landing-surface motion-safe:animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : tests.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-landing-line bg-landing-paper px-6 py-16 text-center sm:py-20">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-landing-field text-landing-accent">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-landing-ink">
              {t("emptyTitle")}
            </h2>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-landing-muted">
              {t("emptyDescription")}
            </p>
            <Button asChild className="mt-6">
              <Link href="/teacher/create-test">
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t("createNewTest")}
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => (
              <li
                key={test.id}
                className="flex min-w-0 flex-col rounded-2xl border border-landing-line bg-landing-paper p-5 shadow-[0_22px_55px_-44px_rgba(7,38,46,0.45)] transition-colors hover:border-landing-accent/45 sm:p-6"
              >
                <h2 className="break-words text-[17px] font-semibold leading-snug tracking-[-0.01em] text-landing-ink">
                  {test.title}
                </h2>
                <div className="mt-3">
                  <SampleTag>{t("code", { code: test.code })}</SampleTag>
                </div>

                <dl className="mt-4 space-y-2 text-sm text-landing-muted">
                  <div className="flex items-center gap-2">
                    <ListChecks
                      className="h-4 w-4 shrink-0 text-landing-accent"
                      aria-hidden="true"
                    />
                    <dd>{t("questions", { count: test.questionCount })}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock
                      className="h-4 w-4 shrink-0 text-landing-accent"
                      aria-hidden="true"
                    />
                    <dd>{t("timeLimit", { minutes: test.timeLimitMinutes })}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-1 flex-col justify-end gap-1.5 border-t border-landing-line pt-4">
                  <div className="flex gap-2">
                    <Button asChild size="sm" className="flex-1">
                      <Link href={`/teacher/results/${test.id}`}>
                        <BarChart3 className="h-4 w-4" aria-hidden="true" />
                        {t("results")}
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href={`/teacher/edit-test/${test.id}`}>
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        {t("edit")}
                      </Link>
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-landing-muted hover:text-destructive"
                    onClick={() => handleDelete(test.id, test.title)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("delete")}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
