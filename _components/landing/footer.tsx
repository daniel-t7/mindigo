"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import ThemeSwitch from "@/_components/ui/theme-switch";
import { Brand } from "@/_components/landing/ui";
import { LanguageSwitch } from "@/_components/landing/language-switch";

function getFooterNav(t: ReturnType<typeof useTranslations>) {
  return [
    {
      id: "product",
      name: t("product"),
      items: [
        { name: t("productItems.0"), href: "/how-it-works" },
        { name: t("productItems.1"), href: "/pricing" },
        { name: t("productItems.2"), href: "/about" },
      ],
    },
    {
      id: "company",
      name: t("company"),
      items: [
        { name: t("companyItems.0"), href: "/contact" },
        { name: t("companyItems.1"), href: "/terms" },
        { name: t("companyItems.2"), href: "/privacy" },
      ],
    },
  ];
}

export function Footer() {
  const t = useTranslations("landing.footer");
  const navigation = getFooterNav(t);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-landing-line bg-landing">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-accent"
            >
              <Brand />
            </Link>
            <p className="mt-3 max-w-[22rem] text-sm leading-[1.65] text-landing-muted">
              {t("tagline")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {navigation.map((section) => (
              <div key={section.id}>
                <p className="text-sm font-semibold text-landing-ink">{section.name}</p>
                <ul className="mt-3 space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-landing-muted transition-colors hover:text-landing-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <p className="text-sm font-semibold text-landing-ink">{t("contact")}</p>
              <a
                href={`mailto:${t("email")}`}
                className="mt-3 inline-block text-sm text-landing-muted transition-colors hover:text-landing-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent"
              >
                {t("email")}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-landing-line pt-6 text-xs text-landing-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {t("made")} {t("by")}{" "}
            <a
              href="https://danieltodorov.pages.dev"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-landing-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent"
            >
              {t("author")}
            </a>
          </p>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <LanguageSwitch alwaysShowLabel />
            <ThemeSwitch className="text-landing-ink hover:bg-landing-surface" />
          </div>
        </div>
      </div>
    </footer>
  );
}
