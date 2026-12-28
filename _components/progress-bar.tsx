"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  total: number;
  current: number;
  answered: Record<string, string>;
}

export function ProgressBar({ total, current, answered }: ProgressBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1;
        const isActive = i === current;
        const isAnswered = answered[Object.keys(answered)[i] ?? ""] !== undefined;
        const isCompleted = i < current;
        return (
          <div key={i} className="flex items-center gap-1.5 sm:gap-2">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors",
                isActive &&
                  "border-landing-accent bg-landing-accent text-landing-accent-ink",
                isCompleted &&
                  "border-landing-accent/40 bg-landing-field text-landing-accent",
                !isActive &&
                  !isCompleted &&
                  isAnswered &&
                  "border-landing-accent/50 bg-landing-surface text-landing-ink",
                !isActive &&
                  !isCompleted &&
                  !isAnswered &&
                  "border-landing-line bg-landing-paper text-landing-muted",
              )}
            >
              {step}
            </div>
            {i < total - 1 && (
              <div
                className={cn(
                  "h-px w-4 rounded-full sm:w-6",
                  isCompleted ? "bg-landing-accent" : "bg-landing-line",
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
