"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTranslations } from "next-intl";
import { ActionLink, Brand } from "@/_components/landing/ui";
import { LanguageSwitch } from "@/_components/landing/language-switch";
import ThemeSwitch from "@/_components/ui/theme-switch";
import { useTheme } from "@/_components/theme-provider";
import { cn } from "@/lib/utils";

export function AppHeader() {
  const t = useTranslations("appHeader");
  const { user } = useUser();
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();

  const links = [
    { href: "/student/join", label: t("joinTest") },
    ...(user
      ? [
          { href: "/teacher/dashboard", label: t("dashboard") },
          { href: "/teacher/create-test", label: t("createTest") },
          { href: "/settings", label: t("settings") },
        ]
      : []),
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-landing-line/70 bg-landing/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-7">
          <Link
            href="/"
            className="shrink-0 rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-accent"
          >
            <Brand />
          </Link>
          <nav className="hidden items-center gap-6 md:flex" aria-label="App">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-accent",
                  isActive(link.href)
                    ? "font-medium text-landing-ink after:absolute after:inset-x-0 after:-bottom-[3px] after:h-0.5 after:rounded-full after:bg-landing-accent"
                    : "text-landing-muted hover:text-landing-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitch />
          <ThemeSwitch className="text-landing-ink hover:bg-landing-surface" />
          {!user ? (
            <>
              <Link
                href="/sign-in"
                className="hidden h-9 items-center rounded-xl px-3 text-sm font-medium text-landing-muted transition-colors hover:text-landing-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent min-[420px]:inline-flex"
              >
                {t("signIn")}
              </Link>
              <ActionLink href="/sign-up" size="sm" className="px-3 sm:px-3.5">
                {t("signUp")}
              </ActionLink>
            </>
          ) : (
            <UserButton appearance={resolvedTheme === "dark" ? dark : undefined} />
          )}
        </div>
      </div>

      <nav
        className="border-t border-landing-line/60 bg-landing/60 md:hidden"
        aria-label="App"
      >
        <div className="mx-auto flex max-w-[1200px] items-center gap-5 overflow-x-auto px-4 py-2 sm:px-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "whitespace-nowrap py-0.5 text-sm transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent",
                isActive(link.href)
                  ? "font-medium text-landing-ink underline decoration-landing-accent decoration-2 underline-offset-4"
                  : "text-landing-muted hover:text-landing-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
