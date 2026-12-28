import { LandingLayout } from "@/_components/landing/landing-layout";
import { LandingHeader } from "@/_components/landing/header";
import { Hero } from "@/_components/landing/hero";
import { HowItWorks } from "@/_components/landing/how-it-works";
import { QuestionShowcase } from "@/_components/landing/question-showcase";
import { ResultsDemo } from "@/_components/landing/results-demo";
import { TestsSearch } from "@/_components/landing/tests-search";
import { StudentJoin } from "@/_components/landing/student-join";
import { PricingBand } from "@/_components/landing/pricing-band";
import { Testimonials } from "@/_components/landing/testimonials";
import { Faq } from "@/_components/landing/faq";
import { Closing } from "@/_components/landing/closing";
import { Footer } from "@/_components/landing/footer";

export default function Home() {
  return (
    <LandingLayout>
      <LandingHeader />
      <main>
        <Hero />
        <HowItWorks />
        <QuestionShowcase />
        <ResultsDemo />
        <TestsSearch />
        <StudentJoin />
        <PricingBand />
        <Testimonials />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </LandingLayout>
  );
}
