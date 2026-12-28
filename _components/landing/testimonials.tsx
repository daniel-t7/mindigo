"use client";

import { useTranslations } from "next-intl";

interface Testimonial {
  name: string;
  role: string;
  text: string;
}

function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  const t = useTranslations("landing.testimonials");
  const items = t.raw("items") as Testimonial[];
  const [featured, ...rest] = items;

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-y border-landing-line/70 bg-landing-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink lg:col-span-7">
            {t("heading")}
          </h2>
          <p className="max-w-[30rem] text-[17px] leading-[1.65] text-landing-muted lg:col-span-5">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <figure className="min-w-0 rounded-2xl border border-landing-line/70 bg-landing-field p-6 sm:p-8 lg:col-span-5">
            <blockquote className="text-[19px] font-medium leading-[1.55] tracking-[-0.01em] text-landing-ink sm:text-[21px]">
              &ldquo;{featured.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-landing-paper font-mono text-xs font-semibold text-landing-accent"
                aria-hidden="true"
              >
                {initialsOf(featured.name)}
              </span>
              <span>
                <span className="block text-sm font-semibold text-landing-ink">
                  {featured.name}
                </span>
                <span className="mt-0.5 block text-xs text-landing-muted">
                  {featured.role}
                </span>
              </span>
            </figcaption>
          </figure>

          <ul className="grid min-w-0 gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
            {rest.map((item) => (
              <li key={item.name}>
                <blockquote className="text-[15px] leading-[1.65] text-landing-ink">
                  &ldquo;{item.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-xs">
                  <span className="font-semibold text-landing-ink">{item.name}</span>
                  <span className="text-landing-muted"> &middot; {item.role}</span>
                </figcaption>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
