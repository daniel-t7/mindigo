"use client";

import { useState, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface QuestionTypeItem {
  id: string;
  tab: string;
  summary: string;
  question: string;
  code?: string;
  options?: string[];
  selected?: number;
  modelAnswer?: string;
}

export function QuestionShowcase() {
  const t = useTranslations("landing.questionTypes");
  const items = t.raw("items") as QuestionTypeItem[];
  const [active, setActive] = useState(0);
  const current = items[active];

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (active + 1) % items.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (active - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = items.length - 1;
    }

    setActive(next);
    document.getElementById(`qtab-${items[next].id}`)?.focus();
  }

  return (
    <section
      id="question-types"
      className="scroll-mt-20 border-y border-landing-line/70 bg-landing-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
              {t("heading")}
            </h2>
            <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.65] text-landing-muted">
              {t("lead")}
            </p>

            <div
              role="tablist"
              aria-label={t("heading")}
              onKeyDown={handleKeyDown}
              className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:items-stretch lg:gap-1"
            >
              {items.map((item, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={item.id}
                    id={`qtab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`qpanel-${item.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(index)}
                    className={cn(
                      "rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent lg:rounded-lg lg:border-transparent lg:px-3.5",
                      isActive
                        ? "border-landing-line bg-landing-paper text-landing-ink shadow-[0_1px_2px_rgba(7,38,46,0.06)] lg:border-landing-line"
                        : "border-landing-line/80 bg-transparent text-landing-muted hover:border-landing-line hover:text-landing-ink",
                    )}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>

            <p className="mt-5 max-w-[32rem] text-[15px] leading-[1.65] text-landing-muted">
              {current.summary}
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            {items.map((item, itemIndex) => (
              <div
                key={item.id}
                id={`qpanel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`qtab-${item.id}`}
                hidden={itemIndex !== active}
                className="min-h-[372px] min-w-0 rounded-2xl border border-landing-line bg-landing-paper p-5 shadow-[0_24px_60px_-40px_rgba(7,38,46,0.4)] sm:p-7"
              >
                <div className="flex items-center justify-between gap-4 border-b border-landing-line pb-4">
                  <p className="font-mono text-xs text-landing-muted">
                    {t("questionLabel", { n: 2, total: 5 })}
                  </p>
                  <span className="font-mono text-xs text-landing-muted">
                    {t("points", { count: 2 })}
                  </span>
                </div>

                <p className="mt-5 text-[17px] font-medium leading-snug text-landing-ink">
                  {item.question}
                </p>

                {item.code ? (
                  <pre className="mt-4 max-w-full overflow-x-auto rounded-xl bg-[#08242d] p-4 font-mono text-[13px] leading-[1.7] text-[#dff4f7]">
                    <code>{item.code}</code>
                  </pre>
                ) : null}

                {item.options ? (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {item.options.map((option, index) => {
                      const isSelected = item.selected === index;
                      return (
                        <li
                          key={option}
                          className={cn(
                            "flex min-h-11 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm text-landing-ink",
                            isSelected
                              ? "border-landing-accent bg-landing-accent/10"
                              : "border-landing-line bg-landing-paper",
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                              isSelected ? "border-landing-accent" : "border-landing-line",
                            )}
                            aria-hidden="true"
                          >
                            {isSelected ? (
                              <span className="h-2.5 w-2.5 rounded-full bg-landing-accent" />
                            ) : null}
                          </span>
                          <span className={cn(isSelected && "font-medium")}>{option}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}

                {item.modelAnswer ? (
                  <div className="mt-4 min-h-[124px] rounded-xl border border-landing-line bg-landing-surface p-4 text-sm text-landing-muted">
                    {t("openPlaceholder")}
                  </div>
                ) : null}
              </div>
            ))}

            {current.modelAnswer ? (
              <div className="mt-3 rounded-xl border border-landing-line bg-landing-paper px-4 py-3 text-sm">
                <span className="font-semibold text-landing-ink">{t("modelLabel")}: </span>
                <span className="text-landing-muted">{current.modelAnswer}</span>
              </div>
            ) : null}

            <p className="mt-3 text-xs text-landing-muted">{t("frameNote")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
