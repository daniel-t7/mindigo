"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { cn } from "@/lib/utils";

export function LanguageSwitch({
  className,
  alwaysShowLabel = false,
}: {
  className?: string;
  alwaysShowLabel?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations("landing.language");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const nextLocale = locale === "bg" ? "en" : "bg";
  const labelClass = alwaysShowLabel ? "" : "hidden sm:inline";

  function toggleLocale() {
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={toggleLocale}
      disabled={isPending}
      aria-label={t("switch", { language: t(nextLocale) })}
      title={t("switch", { language: t(nextLocale) })}
      className={cn(
        "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-landing-line bg-landing-paper px-2.5 font-mono text-[11px] font-semibold tracking-wider text-landing-ink transition-colors hover:border-landing-accent/60 hover:text-landing-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent disabled:opacity-60",
        className,
      )}
    >
      <Languages size={14} aria-hidden="true" className="shrink-0" />
      <span className={labelClass}>{nextLocale.toUpperCase()}</span>
      {alwaysShowLabel ? null : (
        <span className="sr-only sm:hidden">{nextLocale.toUpperCase()}</span>
      )}
    </button>
  );
}
