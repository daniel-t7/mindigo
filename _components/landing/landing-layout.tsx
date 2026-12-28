import { type ReactNode } from "react";

export function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-landing text-landing-ink antialiased selection:bg-landing-highlight selection:text-landing-ink">
      {children}
    </div>
  );
}
