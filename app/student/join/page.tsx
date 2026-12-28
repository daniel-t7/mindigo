"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { useActiveTestStore } from "@/lib/store";
import { Button } from "@/_components/ui/button";
import { Input } from "@/_components/ui/input";
import { Label } from "@/_components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/_components/ui/card";
import { toast } from "sonner";

function JoinForm() {
  const t = useTranslations("student.join");
  const router = useRouter();
  const searchParams = useSearchParams();
  const startSession = useActiveTestStore((s) => s.startSession);
  const [code, setCode] = useState(() => searchParams.get("code")?.toUpperCase() ?? "");
  const [studentName, setStudentName] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      toast.error(t("toastMissingCode"));
      setLoading(false);
      return;
    }

    if (!studentName.trim()) {
      toast.error(t("toastMissingName"));
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/tests/code/${normalized}`);
      if (!res.ok) {
        toast.error(t("toastNotFound"));
        setLoading(false);
        return;
      }

      const test = await res.json();
      startSession(test, studentName.trim());
      router.push(`/student/test/${normalized}`);
    } catch {
      toast.error(t("toastFailed"));
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[1100px] flex-1 items-center justify-center px-5 py-10 sm:px-6 lg:py-16">
      <div className="w-full max-w-[460px]">
        <div className="rounded-[28px] bg-landing-field p-3 sm:p-5">
          <Card className="rounded-2xl py-6 shadow-[0_26px_65px_-42px_rgba(7,38,46,0.5)] sm:py-7">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold tracking-[-0.025em] text-landing-ink">
                <span className="landing-marker inline-block">{t("title")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleJoin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="code" className="text-xs font-medium text-landing-muted">
                    {t("testCode")}
                  </Label>
                  <Input
                    id="code"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    placeholder={t("codePlaceholder")}
                    className="h-14 rounded-xl border-landing-accent/40 bg-landing-surface text-center font-mono text-xl font-semibold uppercase tracking-[0.4em] placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:normal-case placeholder:tracking-normal"
                    maxLength={6}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-medium text-landing-muted">
                    {t("yourName")}
                  </Label>
                  <Input
                    id="name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder={t("namePlaceholder")}
                    className="h-12"
                    autoComplete="name"
                  />
                </div>
                <Button type="submit" size="lg" className="h-12 w-full" disabled={loading}>
                  {loading ? t("joining") : t("startTest")}
                  {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function JoinTestPage() {
  const t = useTranslations("student.join");
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center px-5 py-20">
          <p role="status" className="text-sm text-landing-muted">
            {t("loading")}
          </p>
        </div>
      }
    >
      <JoinForm />
    </Suspense>
  );
}
