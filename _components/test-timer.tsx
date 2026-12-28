"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestTimerProps {
  startedAt: string;
  timeLimitMinutes: number;
  onExpire: () => void;
  label?: string;
}

export function TestTimer({ startedAt, timeLimitMinutes, onExpire, label }: TestTimerProps) {
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  const calcRemaining = useCallback(() => {
    const start = new Date(startedAt).getTime();
    const end = start + timeLimitMinutes * 60 * 1000;
    const now = Date.now();
    return Math.max(0, Math.floor((end - now) / 1000));
  }, [startedAt, timeLimitMinutes]);

  const [remaining, setRemaining] = useState(calcRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      const r = calcRemaining();
      setRemaining(r);
      if (r <= 0) {
        clearInterval(interval);
        onExpireRef.current();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [calcRemaining]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const isLow = remaining < 60;

  return (
    <div className="flex items-center gap-2">
      {label ? (
        <span className="hidden font-mono text-[11px] text-landing-muted sm:inline">{label}</span>
      ) : null}
      <span
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-full border bg-landing-paper px-3.5 font-mono text-sm font-semibold tabular-nums text-landing-ink",
          isLow
            ? "motion-safe:animate-pulse border-[#b3473d]/45 bg-[#b3473d]/10 text-[#b3473d] dark:text-[#ff9b8f]"
            : "border-landing-line",
        )}
      >
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}
