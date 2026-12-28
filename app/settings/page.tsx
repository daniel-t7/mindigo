"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useUser } from "@clerk/nextjs";
import { ArrowLeft, Globe } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/_components/ui/select";
import { Card, CardContent } from "@/_components/ui/card";
import { Label } from "@/_components/ui/label";
import { Separator } from "@/_components/ui/separator";

function getLocaleFromCookie(): string {
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]*)/);
  return match ? match[1] : "en";
}

const LOCALES = [
  { value: "en", label: "English" },
  { value: "bg", label: "Български" },
];

export default function SettingsPage() {
  const t = useTranslations("appHeader");
  const tSettings = useTranslations("settings");
  const tResults = useTranslations("teacher.results");
  const { isLoaded, user } = useUser();

  if (!isLoaded) return null;
  if (!user) return null;

  const currentLocale = getLocaleFromCookie();

  function handleLocaleChange(value: string) {
    document.cookie = `NEXT_LOCALE=${value}; path=/; max-age=31536000; SameSite=Lax`;
    window.location.reload();
  }

  return (
    <div className="mx-auto max-w-[760px] px-5 py-10 sm:px-6 lg:py-14">
      <Link
        href="/teacher/dashboard"
        className="inline-flex items-center gap-2 rounded-lg text-sm text-landing-muted transition-colors hover:text-landing-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {tResults("backToDashboard")}
      </Link>

      <h1 className="mt-6 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
        <span className="landing-marker inline-block">{t("settings")}</span>
      </h1>

      <Card className="mt-8">
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-landing-field text-landing-accent">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-base font-semibold tracking-[-0.01em] text-landing-ink">
                {tSettings("languageTitle")}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-landing-muted">
              {tSettings("languageDescription")}
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <Label htmlFor="language" className="sr-only">
              {tSettings("languageLabel")}
            </Label>
            <Select value={currentLocale} onValueChange={handleLocaleChange}>
              <SelectTrigger id="language" className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LOCALES.map((locale) => (
                  <SelectItem key={locale.value} value={locale.value}>
                    {locale.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator className="my-6" />

          <p className="text-sm leading-relaxed text-landing-muted">
            {tSettings("profileNote")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
