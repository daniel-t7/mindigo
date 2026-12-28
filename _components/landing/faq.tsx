"use client";

import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import Link from "next/link";

interface FaqItem {
  question: string;
  answer: string;
}

export function Faq() {
  const t = useTranslations("landing.faq");
  const items = t.raw("items") as FaqItem[];

  return (
    <section id="faq" className="scroll-mt-20 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
            {t("heading")}
          </h2>
          <p className="mt-4 max-w-[26rem] text-[17px] leading-[1.65] text-landing-muted">
            {t("lead")}
          </p>
          <p className="mt-6 text-sm text-landing-muted">
            {t("contactPrompt")}{" "}
            <Link
              href="/contact"
              className="font-medium text-landing-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-accent"
            >
              {t("contactLink")}
            </Link>
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-landing-line">
            {items.map((item) => (
              <li key={item.question} className="border-b border-landing-line">
                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md text-left text-base font-medium text-landing-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-accent [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <Plus
                      className="h-4 w-4 shrink-0 text-landing-accent transition-transform duration-200 group-open:rotate-45"
                      aria-hidden
                    />
                  </summary>
                  <p className="mt-3 max-w-[60ch] pr-8 text-[15px] leading-[1.65] text-landing-muted">
                    {item.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
