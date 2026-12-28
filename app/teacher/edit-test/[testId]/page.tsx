"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import type { QuestionType, GradeThreshold } from "@/lib/store";
import { Switch } from "@/_components/ui/switch";
import { Button } from "@/_components/ui/button";
import { Input } from "@/_components/ui/input";
import { Textarea } from "@/_components/ui/textarea";
import { Label } from "@/_components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/_components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/_components/ui/card";
import { Separator } from "@/_components/ui/separator";
import { Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";

interface QuestionForm {
  id: string;
  type: QuestionType;
  text: string;
  options: string[];
  correctAnswer: string;
  imageUrl: string;
  codeLanguage: string;
  codeCode: string;
  points: number;
}

function freshQuestion(): QuestionForm {
  return {
    id: crypto.randomUUID(),
    type: "multiple-choice",
    text: "",
    options: ["", "", "", ""],
    correctAnswer: "",
    imageUrl: "",
    codeLanguage: "",
    codeCode: "",
    points: 1,
  };
}

const CODE_LANGUAGES = [
  "C#",
  "Java",
  "JavaScript",
  "Python",
  "C++",
  "TypeScript",
  "Go",
  "Rust",
  "SQL",
  "HTML",
  "CSS",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
  "Other",
];

export default function EditTestPage() {
  const t = useTranslations("teacher.editTest");
  const { testId } = useParams<{ testId: string }>();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(30);
  const [questions, setQuestions] = useState<QuestionForm[]>([]);
  const [scoringFormula, setScoringFormula] = useState<GradeThreshold[]>([
    { minPoints: 0, label: "F" },
  ]);
  const [isPublic, setIsPublic] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  function updateThreshold(index: number, field: keyof GradeThreshold, value: unknown) {
    setScoringFormula((prev) =>
      prev.map((t, i) => (i === index ? { ...t, [field]: value } : t)),
    );
  }

  function addThreshold() {
    const maxPoints = questions.reduce((sum, q) => sum + q.points, 0);
    const nextMin = scoringFormula.length > 0
      ? scoringFormula[scoringFormula.length - 1].minPoints + 1
      : 0;
    setScoringFormula((prev) => [
      ...prev,
      { minPoints: Math.min(nextMin, maxPoints), label: "" },
    ]);
  }

  function removeThreshold(index: number) {
    setScoringFormula((prev) => prev.filter((_, i) => i !== index));
  }

  useEffect(() => {
    fetch(`/api/tests/${testId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Test not found");
        return res.json();
      })
      .then((data) => {
        setTitle(data.title);
        setTimeLimitMinutes(data.timeLimitMinutes);
        setScoringFormula(data.scoringFormula ? JSON.parse(data.scoringFormula) : [{ minPoints: 0, label: "F" }]);
        setIsPublic(data.isPublic ?? false);
        setQuestions(
          data.questions.map((q: {
            id: string;
            type: string;
            text: string;
            options: string | null;
            correctAnswer: string;
            imageUrl: string | null;
            codeBlock: string | null;
            points: number | null;
          }) => {
            const parsedCodeBlock = q.codeBlock ? JSON.parse(q.codeBlock) : null;
            return {
              id: q.id,
              type: q.type as QuestionType,
              text: q.text,
              options: q.options ? JSON.parse(q.options) : [],
              correctAnswer: q.correctAnswer,
              imageUrl: q.imageUrl ?? "",
              codeLanguage: parsedCodeBlock?.language ?? "",
              codeCode: parsedCodeBlock?.code ?? "",
              points: q.points ?? 1,
            };
          }),
        );
      })
      .catch(() => {
        toast.error(t("toastNotFound"));
        router.push("/teacher/dashboard");
      })
      .finally(() => setLoading(false));
  }, [testId, router, t]);

  function addQuestion() {
    setQuestions((prev) => [...prev, freshQuestion()]);
  }

  function removeQuestion(id: string) {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  function updateQuestion(id: string, field: keyof QuestionForm, value: unknown) {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, [field]: value } : q)),
    );
  }

  function updateOption(questionId: string, index: number, value: string) {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? { ...q, options: q.options.map((o, i) => (i === index ? value : o)) }
          : q,
      ),
    );
  }

  function addOption(questionId: string) {
    setQuestions((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, options: [...q.options, ""] } : q)),
    );
  }

  function removeOption(questionId: string, index: number) {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? { ...q, options: q.options.filter((_, i) => i !== index) }
          : q,
      ),
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) {
      toast.error(t("toastMissingTitle"));
      return;
    }

    if (questions.length === 0) {
      toast.error(t("toastMissingQuestion"));
      return;
    }

    for (const q of questions) {
      if (!q.text.trim()) {
        toast.error(t("toastMissingText"));
        return;
      }
      if ((q.type === "multiple-choice" || q.type === "true-false") && !q.correctAnswer) {
        toast.error(t("toastMissingCorrectAnswer"));
        return;
      }
      if (q.type === "open" && !q.correctAnswer.trim()) {
        toast.error(t("toastMissingModelAnswer"));
        return;
      }
    }

    setSaving(true);

    const sortedFormula = [...scoringFormula].sort((a, b) => a.minPoints - b.minPoints);

    const mapped = questions.map((q) => ({
      id: q.id,
      type: q.type,
      text: q.text,
      options: q.type === "multiple-choice"
        ? q.options.filter((o) => o.trim())
        : q.type === "true-false"
          ? ["True", "False"]
          : [],
      correctAnswer: q.correctAnswer,
      imageUrl: q.imageUrl || undefined,
      codeBlock: q.codeLanguage && q.codeCode
        ? { language: q.codeLanguage, code: q.codeCode }
        : undefined,
      points: q.points,
    }));

    try {
      const res = await fetch(`/api/tests/${testId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          timeLimitMinutes,
          questions: mapped,
          scoringFormula: sortedFormula,
          isPublic,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Failed to save test");
      }

      toast.success(t("toastSaved"));
      router.push("/teacher/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("toastFailed"));
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 lg:py-14">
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

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 lg:py-14">
      <div className="mb-8">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-accent">
          {t("testDetails")}
        </p>
        <h1 className="mt-2 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
          {t("title")}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-landing-field font-mono text-[11px] font-semibold text-landing-accent">
                01
              </span>
              {t("testDetails")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_200px]">
              <div className="space-y-2">
                <Label htmlFor="title">{t("testTitle")}</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t("titlePlaceholder")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time-limit">{t("timeLimit")}</Label>
                <Input
                  id="time-limit"
                  type="number"
                  min={1}
                  max={999}
                  className="font-mono"
                  value={timeLimitMinutes}
                  onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-landing-line bg-landing-surface/60 p-3.5">
              <Switch id="is-public" checked={isPublic} onCheckedChange={setIsPublic} />
              <Label htmlFor="is-public" className="cursor-pointer font-normal">
                {t("publicSwitch")}
              </Label>
            </div>

            <Separator />

            <div className="space-y-3">
              <div>
                <Label>{t("scoringFormula")}</Label>
                <p className="mt-1.5 text-xs leading-relaxed text-landing-muted">
                  {t("scoringDescription")}
                </p>
              </div>
              <div className="space-y-2">
                {scoringFormula.map((threshold, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Input
                      type="number"
                      min={0}
                      className="w-24 font-mono"
                      value={threshold.minPoints}
                      onChange={(e) =>
                        updateThreshold(idx, "minPoints", Number(e.target.value))
                      }
                      placeholder={t("min")}
                    />
                    <span className="font-mono text-[11px] text-landing-muted">{t("pts")}</span>
                    <Input
                      value={threshold.label}
                      onChange={(e) =>
                        updateThreshold(idx, "label", e.target.value)
                      }
                      placeholder={t("gradeLabelPlaceholder")}
                      className="min-w-0 flex-1"
                    />
                    {scoringFormula.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={t("remove")}
                        onClick={() => removeThreshold(idx)}
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addThreshold}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                {t("addThreshold")}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-accent">
                02
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-landing-ink">
                {t("questions")}
              </h2>
            </div>
            <Button type="button" variant="outline" onClick={addQuestion}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t("addQuestion")}
            </Button>
          </div>

          {questions.map((question, idx) => (
            <Card key={question.id}>
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <CardTitle className="flex items-center gap-2.5 text-lg">
                  <span className="h-4 w-1 rounded-full bg-landing-accent" aria-hidden="true" />
                  {t("questionTitle", { n: idx + 1 })}
                </CardTitle>
                {questions.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-landing-muted hover:text-destructive"
                    onClick={() => removeQuestion(question.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("remove")}
                  </Button>
                )}
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_140px]">
                  <div className="space-y-2">
                    <Label>{t("questionType")}</Label>
                    <Select
                      value={question.type}
                      onValueChange={(v: QuestionType) =>
                        updateQuestion(question.id, "type", v)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="multiple-choice">{t("multipleChoice")}</SelectItem>
                        <SelectItem value="true-false">{t("trueFalse")}</SelectItem>
                        <SelectItem value="open">{t("openAnswer")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>{t("points")}</Label>
                    <Input
                      type="number"
                      min={1}
                      className="font-mono"
                      value={question.points}
                      onChange={(e) =>
                        updateQuestion(question.id, "points", Math.max(1, Number(e.target.value)))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>{t("questionText")}</Label>
                  <Textarea
                    value={question.text}
                    onChange={(e) =>
                      updateQuestion(question.id, "text", e.target.value)
                    }
                    placeholder={t("questionPlaceholder")}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t("imageUrl")}</Label>
                  <Input
                    value={question.imageUrl}
                    onChange={(e) =>
                      updateQuestion(question.id, "imageUrl", e.target.value)
                    }
                    placeholder={t("imagePlaceholder")}
                  />
                  {question.imageUrl && (
                    <div className="relative mt-2 overflow-hidden rounded-xl border border-landing-line bg-landing-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={question.imageUrl}
                        alt={t("imageAlt")}
                        className="max-h-48 w-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>{t("codeBlock")}</Label>
                  <div className="flex items-center gap-2">
                    <Select
                      value={question.codeLanguage}
                      onValueChange={(v) =>
                        updateQuestion(question.id, "codeLanguage", v)
                      }
                    >
                      <SelectTrigger className="w-44">
                        <SelectValue placeholder={t("language")} />
                      </SelectTrigger>
                      <SelectContent>
                        {CODE_LANGUAGES.map((lang) => (
                          <SelectItem key={lang} value={lang}>
                            {lang}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {question.codeLanguage && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-landing-muted hover:text-destructive"
                        onClick={() => {
                          updateQuestion(question.id, "codeLanguage", "");
                          updateQuestion(question.id, "codeCode", "");
                        }}
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        {t("remove")}
                      </Button>
                    )}
                  </div>
                  {question.codeLanguage && (
                    <Textarea
                      value={question.codeCode}
                      onChange={(e) =>
                        updateQuestion(question.id, "codeCode", e.target.value)
                      }
                      placeholder={t("codePlaceholder", { language: question.codeLanguage })}
                      className="min-h-[110px] bg-landing-surface font-mono text-[13px] leading-[1.7]"
                    />
                  )}
                </div>

                {(question.type === "multiple-choice") && (
                  <div className="space-y-3">
                    <Label>{t("answerOptions")}</Label>
                    {question.options.map((option, optIdx) => (
                      <div key={optIdx} className="flex items-center gap-2">
                        <span className="w-5 shrink-0 text-center font-mono text-[11px] font-semibold text-landing-muted" aria-hidden="true">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <Input
                          value={option}
                          onChange={(e) => updateOption(question.id, optIdx, e.target.value)}
                          placeholder={t("optionPlaceholder", { n: optIdx + 1 })}
                        />
                        {question.options.length > 2 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={t("remove")}
                            onClick={() => removeOption(question.id, optIdx)}
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addOption(question.id)}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("addOption")}
                    </Button>
                    <Separator />
                    <div className="space-y-2">
                      <Label>{t("correctAnswer")}</Label>
                      <Select
                        value={question.correctAnswer}
                        onValueChange={(v) =>
                          updateQuestion(question.id, "correctAnswer", v)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={t("selectCorrectAnswer")} />
                        </SelectTrigger>
                        <SelectContent>
                          {question.options.filter((o) => o.trim()).map((opt, optIdx) => (
                            <SelectItem key={optIdx} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {question.type === "true-false" && (
                  <div className="space-y-2">
                    <Label>{t("correctAnswer")}</Label>
                    <Select
                      value={question.correctAnswer}
                      onValueChange={(v) =>
                        updateQuestion(question.id, "correctAnswer", v)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t("selectCorrectAnswer")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="True">{t("true")}</SelectItem>
                        <SelectItem value="False">{t("false")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {question.type === "open" && (
                  <div className="space-y-2">
                    <Label>{t("modelAnswer")}</Label>
                    <Textarea
                      value={question.correctAnswer}
                      onChange={(e) =>
                        updateQuestion(question.id, "correctAnswer", e.target.value)
                      }
                      placeholder={t("modelAnswerPlaceholder")}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-landing-line pt-6">
          <Button type="button" variant="outline" onClick={() => router.push("/teacher/dashboard")}>
            {t("cancel")}
          </Button>
          <Button type="submit" disabled={saving} className="min-w-[9rem]">
            {saving ? t("saving") : t("saveChanges")}
          </Button>
        </div>
      </form>
    </div>
  );
}
