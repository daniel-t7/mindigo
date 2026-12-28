"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/_components/ui/input";
import { ActionLink } from "@/_components/landing/ui";

interface SearchResult {
  id: string;
  title: string;
  timeLimitMinutes: number;
  code: string;
}

export function TestsSearch() {
  const t = useTranslations("landing.testsSearch");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function doSearch(q: string) {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);

    if (q.length < 2) {
      setResults([]);
      setSearched(false);
      setSearching(false);
      return;
    }

    setSearching(true);
    timeoutRef.current = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/tests/search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        setResults(data.results ?? []);
        setSearched(true);
      } catch {
        setResults([]);
        setSearched(true);
      } finally {
        setSearching(false);
      }
    }, 300);
  }

  function handleChange(value: string) {
    setQuery(value);
    doSearch(value);
  }

  return (
    <section
      id="search"
      className="scroll-mt-20 border-y border-landing-line/70 bg-landing-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[860px] px-5 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-landing-ink">
            {t("heading")}
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-[17px] leading-[1.65] text-landing-muted">
            {t("description")}
          </p>
        </div>

        <div className="relative mx-auto mt-8 max-w-[620px]">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-landing-muted"
            aria-hidden
          />
          <label htmlFor="landing-test-search" className="sr-only">
            {t("placeholder")}
          </label>
          <Input
            id="landing-test-search"
            type="search"
            value={query}
            onChange={(event) => handleChange(event.target.value)}
            placeholder={t("placeholder")}
            autoComplete="off"
            className="h-14 rounded-xl border-landing-line bg-landing-paper pl-11 pr-11 text-base text-landing-ink shadow-[0_12px_30px_-24px_rgba(7,38,46,0.4)] placeholder:text-landing-muted focus-visible:border-landing-accent focus-visible:ring-2 focus-visible:ring-landing-accent/30 md:text-base"
          />
          {searching ? (
            <Loader2
              className="absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 animate-spin text-landing-muted"
              aria-hidden
            />
          ) : null}
        </div>

        <div aria-live="polite">
          {searched && query.length >= 2 ? (
            <div className="mx-auto mt-5 max-w-[720px]">
              {results.length === 0 ? (
                <p className="text-center text-sm text-landing-muted">
                  {t("noResults", { query })}
                </p>
              ) : (
                <ul className="divide-y divide-landing-line overflow-hidden rounded-xl border border-landing-line bg-landing-paper">
                  {results.map((test) => (
                    <li
                      key={test.id}
                      className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
                    >
                      <div className="min-w-0">
                        <h3 className="truncate text-[15px] font-semibold text-landing-ink">
                          {test.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-landing-muted">
                          {t("code")}: {test.code} &middot; {test.timeLimitMinutes} {t("min")}
                        </p>
                      </div>
                      <ActionLink
                        href={`/student/join?code=${encodeURIComponent(test.code)}`}
                        size="sm"
                        className="self-start sm:self-auto"
                      >
                        {t("joinTest")}
                      </ActionLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
