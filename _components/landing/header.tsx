"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { ActionLink, Brand } from "@/_components/landing/ui";
import { LanguageSwitch } from "@/_components/landing/language-switch";
import ThemeSwitch from "@/_components/ui/theme-switch";

export function LandingHeader() {
  const t = useTranslations("landing.header");
  const { isSignedIn } = useUser();

  const navLinks = [
    { href: "/#how-it-works", label: t("howItWorks") },
    { href: "/#search", label: t("findTests") },
    { href: "/#pricing", label: t("pricing") },
    { href: "/#testimonials", label: t("testimonials") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-landing-line/70 bg-landing/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-accent">
          <Brand />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-landing-muted transition-colors hover:text-landing-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitch />
          <ThemeSwitch className="text-landing-ink hover:bg-landing-surface" />
          {isSignedIn ? (
            <ActionLink href="/teacher/dashboard" size="sm">
              {t("dashboard")}
            </ActionLink>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="hidden h-9 items-center rounded-xl px-2.5 text-sm font-medium text-landing-muted transition-colors hover:text-landing-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent min-[380px]:inline-flex sm:px-3.5"
              >
                {t("signIn")}
              </Link>
              <ActionLink href="/sign-up" size="sm" className="px-3 sm:px-3.5">
                {t("getStarted")}
              </ActionLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
