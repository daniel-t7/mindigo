"use client";

import { useTranslations } from "next-intl";
import type { Question } from "@/lib/store";
import { Label } from "@/_components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/_components/ui/radio-group";
import { Textarea } from "@/_components/ui/textarea";

interface QuestionRendererProps {
  question: Question;
  value: string;
  onChange: (value: string) => void;
}

const optionRow =
  "flex items-center gap-3 rounded-xl border border-landing-line bg-landing-paper p-3.5 transition-colors has-[[data-state=checked]]:border-landing-accent has-[[data-state=checked]]:bg-landing-field dark:has-[[data-state=checked]]:bg-landing-accent/10";

export function QuestionRenderer({ question, value, onChange }: QuestionRendererProps) {
  const t = useTranslations("questionRenderer");

  if (question.type === "multiple-choice") {
    return (
      <RadioGroup value={value} onValueChange={onChange} className="gap-3">
        {question.options.map((option, idx) => (
          <div key={idx} className={optionRow}>
            <RadioGroupItem value={option} id={`q-${question.id}-o-${idx}`} />
            <Label
              htmlFor={`q-${question.id}-o-${idx}`}
              className="flex-1 cursor-pointer text-[15px] font-normal leading-snug text-landing-ink"
            >
              {option}
            </Label>
          </div>
        ))}
      </RadioGroup>
    );
  }

  if (question.type === "true-false") {
    const options = [
      { value: "True", label: t("true") },
      { value: "False", label: t("false") },
    ];
    return (
      <RadioGroup value={value} onValueChange={onChange} className="gap-3">
        {options.map((option) => (
          <div key={option.value} className={optionRow}>
            <RadioGroupItem value={option.value} id={`q-${question.id}-tf-${option.value}`} />
            <Label
              htmlFor={`q-${question.id}-tf-${option.value}`}
              className="flex-1 cursor-pointer text-[15px] font-normal leading-snug text-landing-ink"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    );
  }

  return (
    <Textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={t("placeholder")}
      className="min-h-[140px] resize-y"
    />
  );
}
