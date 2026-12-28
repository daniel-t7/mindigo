"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { ActionLink } from "@/_components/landing/ui";

export function Closing() {
  const t = useTranslations("landing.closing");
  const { isSignedIn, isLoaded } = useUser();

  return (
    <section
      id="get-started"
      className="scroll-mt-20 relative overflow-hidden bg-landing-dark text-landing-on-dark"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-[-1.5rem] hidden select-none font-mono text-[clamp(5rem,13vw,11rem)] font-semibold leading-none tracking-[-0.06em] text-white/[0.045] sm:block"
      >
        K7M2QF
      </span>

      <div className="relative mx-auto max-w-[1200px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-[680px]">
          <h2 className="text-[clamp(2.15rem,4.8vw,3.9rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-landing-on-dark">
            {t("heading")}
          </h2>
          <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.65] text-landing-on-dark/75">
            {t("lead")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ActionLink
              href={isLoaded && isSignedIn ? "/teacher/create-test" : "/sign-up"}
              variant="onDark"
              size="lg"
              className="sm:min-w-[164px]"
            >
              {t("create")}
            </ActionLink>
            <ActionLink
              href="/student/join"
              variant="onDarkOutline"
              size="lg"
              className="sm:min-w-[164px]"
            >
              {t("take")}
            </ActionLink>
          </div>

          <p className="mt-6 text-sm text-landing-on-dark/70">
            {t("signInPrompt")}{" "}
            <Link
              href="/sign-in"
              className="font-medium text-landing-on-dark-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-on-dark-accent"
            >
              {t("signIn")}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
