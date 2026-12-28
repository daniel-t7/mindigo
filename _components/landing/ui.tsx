import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ActionVariant = "primary" | "outline" | "ghost" | "onDark" | "onDarkOutline";
type ActionSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-colors duration-150 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px";

const variants: Record<ActionVariant, string> = {
  primary:
    "bg-landing-accent text-landing-accent-ink hover:bg-landing-accent-hover focus-visible:outline-landing-accent",
  outline:
    "border border-landing-line bg-landing-paper text-landing-ink hover:border-landing-accent/60 hover:bg-landing-surface focus-visible:outline-landing-accent",
  ghost:
    "text-landing-ink hover:bg-landing-surface focus-visible:outline-landing-accent",
  onDark:
    "bg-landing-on-dark-accent text-landing-on-dark-accent-ink hover:bg-landing-on-dark-accent/85 focus-visible:outline-landing-on-dark-accent",
  onDarkOutline:
    "border border-white/25 text-landing-on-dark hover:bg-white/10 focus-visible:outline-landing-on-dark-accent",
};

const sizes: Record<ActionSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-4.5 text-[15px]",
  lg: "h-12 px-5 text-[15px]",
};

export function ActionLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: {
  href: ComponentProps<typeof Link>["href"];
  variant?: ActionVariant;
  size?: ActionSize;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </Link>
  );
}

export function Brand({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline text-[1.2rem] font-semibold tracking-[-0.035em] text-landing-ink",
        className,
      )}
    >
      mindigo
      <span className="text-landing-accent">.</span>
    </span>
  );
}

export function SampleTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-landing-line bg-landing-surface px-2 py-1 font-mono text-[11px] font-medium tracking-wide text-landing-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
