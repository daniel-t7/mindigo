"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { dark } from "@clerk/themes";
import { Brand } from "@/_components/landing/ui";
import { LanguageSwitch } from "@/_components/landing/language-switch";
import ThemeSwitch from "@/_components/ui/theme-switch";
import { useTheme } from "@/_components/theme-provider";

export function useAuthAppearance() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return {
    baseTheme: isDark ? dark : undefined,
    variables: isDark
      ? {
          colorPrimary: "#6fe4f1",
          colorBackground: "#0e2b34",
          colorText: "#e7f4f6",
          colorTextSecondary: "#9cb8c0",
          colorInputBackground: "#0b242c",
          colorInputText: "#e7f4f6",
          colorNeutral: "#e7f4f6",
          borderRadius: "0.75rem",
          fontFamily: "inherit",
        }
      : {
          colorPrimary: "#0f7f97",
          colorBackground: "#ffffff",
          colorText: "#0b2830",
          colorTextSecondary: "#4d6870",
          colorInputBackground: "#f4f9fa",
          colorInputText: "#0b2830",
          colorNeutral: "#0b2830",
          borderRadius: "0.75rem",
          fontFamily: "inherit",
        },
    elements: {
      rootBox: "w-full",
      cardBox: "w-full bg-transparent! shadow-none!",
      card: "w-full rounded-2xl border border-landing-line bg-landing-paper! shadow-[0_28px_70px_-45px_rgba(7,38,46,0.5)]!",
      navbar: "bg-transparent!",
      navbarButton: "text-landing-muted! hover:text-landing-ink!",
      headerTitle: "text-landing-ink! font-semibold! tracking-[-0.02em]!",
      headerSubtitle: "text-landing-muted!",
      socialButtonsBlockButton:
        "rounded-xl border border-landing-line bg-landing-paper! text-landing-ink! shadow-none! hover:bg-landing-surface!",
      socialButtonsBlockButtonText: "text-landing-ink! font-medium!",
      dividerLine: "bg-landing-line!",
      dividerText: "text-landing-muted!",
      formFieldLabel: "text-landing-ink! font-medium!",
      formFieldInput:
        "rounded-xl border border-landing-line bg-landing-surface! text-landing-ink! shadow-none! focus:border-landing-accent!",
      formFieldInputShowPasswordButton: "text-landing-muted!",
      formButtonPrimary:
        "rounded-xl bg-landing-accent! text-landing-accent-ink! shadow-none! normal-case! font-medium! hover:bg-landing-accent-hover!",
      formButtonReset: "text-landing-accent! hover:text-landing-accent-hover!",
      formResendCodeLink: "text-landing-accent! hover:text-landing-accent-hover!",
      otpCodeFieldInput:
        "rounded-xl border border-landing-line bg-landing-surface! text-landing-ink!",
      identityPreviewEditButton: "text-landing-accent!",
      footer: "bg-transparent!",
      footerAction: "bg-transparent!",
      footerActionText: "text-landing-muted!",
      footerActionLink: "text-landing-accent! hover:text-landing-accent-hover!",
      dividerRow: "text-landing-muted!",
      alert: "rounded-xl border border-destructive/30 bg-destructive/10",
      alertText: "text-destructive!",
      formFieldWarningText: "text-destructive!",
      formFieldErrorText: "text-destructive!",
    },
  };
}

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-landing text-landing-ink">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-accent"
        >
          <Brand />
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitch />
          <ThemeSwitch className="text-landing-ink hover:bg-landing-surface" />
        </div>
      </div>

      <main className="flex flex-1 items-center justify-center px-4 pb-16 pt-6 sm:px-6">
        <div className="w-full max-w-[460px]">
          <div className="rounded-[28px] bg-landing-field p-3 sm:p-4">{children}</div>
        </div>
      </main>
    </div>
  );
}
