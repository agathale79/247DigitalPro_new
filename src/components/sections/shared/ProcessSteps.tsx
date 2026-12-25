"use client";

import type { ReactNode } from "react";
import {
  Search,
  Lightbulb,
  PenTool,
  Rocket,
  TrendingUp,
  BarChart3,
  LineChart,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { brandProcessSteps } from "@/config/brand";
import { cn } from "@/lib/cn";

const stepIcons: LucideIcon[] = [
  Search,
  Lightbulb,
  PenTool,
  Rocket,
  TrendingUp,
  BarChart3,
  LineChart,
];

const steps = brandProcessSteps.map((step, i) => ({
  ...step,
  icon: stepIcons[i] ?? Search,
}));

export interface ProcessStepsProps {
  overline?: string;
  title?: ReactNode;
  subtitle?: string;
  className?: string;
}

export function ProcessSteps({
  overline = "How We Work",
  title = (
    <>
      From audit to <span className="text-primary">measurable growth</span>
    </>
  ),
  subtitle = "Seven clear steps, driven by real data, not guesswork.",
  className,
}: ProcessStepsProps) {
  return (
    <section className={cn("bg-brand-mint/60 py-14 md:py-20", className)}>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-overline mb-3">{overline}</p>
          <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight text-wordmark">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lead text-slate">{subtitle}</p>
        </div>

        {/* A list on phones, a grid on tablets, one row on wide screens. */}
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-y-8 xl:grid-cols-7 xl:gap-x-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="relative flex items-center gap-4 md:flex-col md:gap-3 md:text-center"
              >
                {/* Line joining each circle to the next on the single-row layout */}
                {index < steps.length - 1 && (
                  <span
                    className="absolute left-[calc(50%+2.25rem)] top-7 hidden h-px w-[calc(100%-3.5rem)] bg-primary/25 xl:block"
                    aria-hidden
                  />
                )}
                <span
                  className={cn(
                    "flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-on-dark",
                    index % 2 === 0 ? "bg-primary" : "bg-deep-mint"
                  )}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold leading-snug text-wordmark">
                    <span className="text-primary">{index + 1}</span> {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate">{step.short}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
