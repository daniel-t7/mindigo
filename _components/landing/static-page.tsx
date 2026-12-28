import type { ReactNode } from "react";
import { LandingLayout } from "@/_components/landing/landing-layout";
import { LandingHeader } from "@/_components/landing/header";
import { Footer } from "@/_components/landing/footer";
import { cn } from "@/lib/utils";

export function StaticPage({
  title,
  width = "narrow",
  children,
}: {
  title: string;
  width?: "narrow" | "wide";
  children: ReactNode;
}) {
  return (
    <LandingLayout>
      <LandingHeader />
      <section className="w-full py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className={cn("min-w-0", width === "wide" ? "max-w-[1000px]" : "max-w-[780px]")}>
            <h1 className="text-[clamp(2.3rem,5.2vw,3.9rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-landing-ink">
              <span className="landing-marker inline-block">{title}</span>
            </h1>
            <div className="mt-10">{children}</div>
          </div>
        </div>
      </section>
      <Footer />
    </LandingLayout>
  );
}
