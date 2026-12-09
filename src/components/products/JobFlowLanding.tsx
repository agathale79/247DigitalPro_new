"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  Check,
  ClipboardList,
  CreditCard,
  ExternalLink,
  EyeOff,
  FileCheck,
  Layers,
  MessagesSquare,
  Play,
  Puzzle,
  Receipt,
  Repeat,
  Target,
  Unplug,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useStrategyCall } from "@/components/layout/StrategyCallPopup";
import { BrandCTA } from "@/components/ui/BrandCTA";
import { Button, buttonVariants } from "@/components/ui/Button";
import { LaptopDashboard } from "@/components/products/LaptopDashboard";
import { StageMockup } from "@/components/products/JobFlowMockups";
import { cn } from "@/lib/cn";
import {
  jobflowModules,
  jobflowProblems,
  jobflowPromises,
  jobflowStages,
  jobflowVideo,
  type JobFlowStage,
} from "@/data/jobflow-landing";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "credit-card": CreditCard,
  layers: Layers,
  unplug: Unplug,
  repeat: Repeat,
  puzzle: Puzzle,
  "eye-off": EyeOff,
  target: Target,
  messages: MessagesSquare,
  calculator: Calculator,
  receipt: Receipt,
  clipboard: ClipboardList,
  "file-check": FileCheck,
};

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
} as const;

function SectionHeading({
  overline,
  title,
  description,
  align = "left",
}: {
  overline: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      {...reveal}
      className={cn(
        "mb-10 max-w-3xl md:mb-14",
        align === "center" && "mx-auto text-center",
      )}
    >
      <p className="text-overline mb-3">{overline}</p>
      <h2 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-wordmark">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lead text-slate">{description}</p>
      )}
    </motion.div>
  );
}

/* ---------- Hero ---------- */

function Hero({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-pale-blue/60 via-white to-brand-mint/35 pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-brand-mint/50 blur-[100px]" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-pale-blue/70 blur-[100px]" />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-overline mb-4"
            >
              JobFlow by 247 Digital Pro
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-wordmark"
            >
              One flexible system, from first inquiry to{" "}
              <span className="text-primary">final invoice</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-xl text-lead text-slate"
            >
              {
                "Stop paying for multiple platforms and features your business doesn't use. JobFlow brings your business operations together in one flexible platform, customized around the way your business works."
              }
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={onRequestDemo}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Request a Personalized Demo
              </Button>
              <Button
                href="#video"
                variant="outline"
                size="lg"
                icon={<Play className="h-4 w-4" />}
              >
                Watch the Video
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 grid max-w-lg gap-x-6 gap-y-3 sm:grid-cols-2"
            >
              {jobflowPromises.map((promise) => (
                <li
                  key={promise}
                  className="flex items-center gap-2.5 text-sm font-medium text-ink"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-mint text-deep-mint">
                    <Check className="h-3 w-3" />
                  </span>
                  {promise}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto w-full max-w-xl lg:max-w-none"
          >
            <LaptopDashboard />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Problem ---------- */

function ProblemSection() {
  return (
    <section id="problem" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading
          overline="Why JobFlow"
          title={<>The Problem We&rsquo;re Solving</>}
          description={
            <>
              Small and midsize businesses are spending too much money and time
              managing disconnected software systems that don&rsquo;t fully meet
              their needs. Many rely on multiple platforms to manage different
              parts of their operations: CRM, lead management, customer
              communication, pricing, quoting, sales orders, invoicing, and
              production.
            </>
          }
        />

        <p className="mb-6 font-heading text-lg font-semibold text-ink">
          The problem is that:
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobflowProblems.map((problem, i) => {
            const Icon = iconMap[problem.icon];
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="rounded-2xl border border-border bg-surface/60 p-6 transition-shadow hover:shadow-[0_8px_30px_rgba(30,90,152,0.1)]"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-pale-blue text-primary">
                  {Icon && <Icon className="h-6 w-6" />}
                </span>
                <h3 className="font-heading text-lg font-bold text-ink">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {problem.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Core statement ---------- */

function StatementBand() {
  return (
    <section className="surface-dark relative overflow-hidden bg-deep-navy py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-primary/30 blur-[110px]" />
        <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-deep-mint/25 blur-[110px]" />
      </div>
      <Container className="relative z-10 max-w-4xl text-center">
        <motion.div {...reveal}>
          <p className="text-overline mb-4">The core problem</p>
          <h2 className="font-heading text-[clamp(1.875rem,4.5vw,3.25rem)] font-bold leading-tight">
            Your business shouldn&rsquo;t have to work around your software.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lead text-white/80">
            Businesses shouldn&rsquo;t have to pay for multiple platforms,
            unused features, and disconnected tools just to manage their daily
            operations.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-lead text-white">
            They need{" "}
            <strong className="font-semibold text-mid-mint">
              one flexible system
            </strong>{" "}
            that brings their processes together, adapts to their workflows,
            and grows with their business.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

/* ---------- Stop paying + demo CTA ---------- */

function StopPayingSection({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <motion.div
          {...reveal}
          className="surface-dark mx-auto max-w-3xl rounded-2xl border border-white/15 bg-deep-navy px-6 py-10 text-center shadow-[0_12px_40px_rgba(15,30,48,0.18)] sm:px-12 sm:py-12"
        >
          <h2 className="font-heading text-2xl font-bold leading-snug sm:text-3xl">
            {
              "Stop paying for multiple platforms and features your business doesn't use."
            }
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            JobFlow brings your business operations together in one flexible
            platform, customized around the way your business works.
          </p>
          <div className="mt-7 flex justify-center">
            <Button
              variant="mint"
              size="lg"
              onClick={onRequestDemo}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Request a Personalized Demo
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ---------- Modules ---------- */

function ModulesSection() {
  return (
    <section id="features" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeading
          overline="What is inside JobFlow"
          title={
            <>
              Everything your operation runs on,{" "}
              <span className="text-primary">in one place</span>
            </>
          }
          description="Replace the patchwork of CRMs, spreadsheets, and inboxes with one connected system."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobflowModules.map((module, i) => {
            const Icon = iconMap[module.icon];
            return (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(30,90,152,0.05)]"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-mint text-deep-mint">
                  {Icon && <Icon className="h-6 w-6" />}
                </span>
                <h3 className="font-heading text-lg font-bold leading-snug text-ink">
                  {module.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {module.description}
                </p>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="surface-dark relative overflow-hidden rounded-2xl bg-primary p-6"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
              <Workflow className="h-6 w-6" />
            </span>
            <h3 className="font-heading text-lg font-bold leading-snug">
              Built around your workflow
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              JobFlow adapts to the way your business already works, instead of
              forcing you to adapt to the software.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Stages ---------- */

function StagesSection({ onRequestDemo }: { onRequestDemo: () => void }) {
  const [activeId, setActiveId] = useState<JobFlowStage["id"]>("lead");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const count = jobflowStages.length;
  const activeIndex = jobflowStages.findIndex((s) => s.id === activeId);
  const active = jobflowStages[activeIndex];
  const next = jobflowStages[activeIndex + 1];

  const selectStage = (index: number, focus = false) => {
    const stage = jobflowStages[index];
    setActiveId(stage.id);
    if (focus) tabRefs.current[stage.id]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let target = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      target = (index + 1) % count;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      target = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      target = 0;
    } else if (e.key === "End") {
      target = count - 1;
    } else {
      return;
    }
    e.preventDefault();
    selectStage(target, true);
  };

  return (
    <section id="stages" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading
          overline="How a job flows"
          title={
            <>
              From first inquiry to{" "}
              <span className="text-primary">final invoice</span>
            </>
          }
          description="Follow one customer through every stage. Select a stage to see how JobFlow handles it."
          align="center"
        />

        <div
          role="tablist"
          aria-label="JobFlow stages"
          className="relative mb-8 flex gap-2 overflow-x-auto pb-3 lg:grid lg:grid-cols-6 lg:gap-0 lg:overflow-visible lg:pb-0"
        >
          {jobflowStages.map((stage, i) => {
            const selected = i === activeIndex;
            const done = i < activeIndex;
            return (
              <button
                key={stage.id}
                ref={(el) => {
                  tabRefs.current[stage.id] = el;
                }}
                id={`jobflow-tab-${stage.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="jobflow-stage-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectStage(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group relative flex min-w-28 shrink-0 flex-col items-center gap-2 px-2 text-center focus-visible:outline-none lg:min-w-0"
              >
                {i < count - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-1/2 top-5 hidden h-0.5 w-full transition-colors lg:block",
                      done ? "bg-deep-mint" : "bg-border",
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-heading text-sm font-bold transition-colors group-focus-visible:ring-2 group-focus-visible:ring-primary group-focus-visible:ring-offset-2",
                    selected && "border-primary bg-primary text-white",
                    done && "border-deep-mint bg-brand-mint text-deep-mint",
                    !selected && !done && "border-border bg-white text-slate",
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "font-heading text-sm font-semibold",
                    selected ? "text-primary" : "text-ink",
                  )}
                >
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={active.id}
          role="tabpanel"
          id="jobflow-stage-panel"
          aria-labelledby={`jobflow-tab-${active.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid items-center gap-8 rounded-3xl border border-border bg-surface/60 p-6 sm:p-8 lg:min-h-[26rem] lg:grid-cols-2 lg:gap-12 lg:p-10"
        >
          <div>
            <p className="text-overline mb-3">
              Stage {activeIndex + 1} of {count}
            </p>
            <h3 className="font-heading text-2xl font-bold text-wordmark sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-3 text-slate">{active.description}</p>
            <ul className="mt-5 space-y-2.5">
              {active.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-ink"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-mint text-deep-mint">
                    <Check className="h-3 w-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              {next ? (
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => selectStage(activeIndex + 1)}
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Next: {next.label}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  onClick={onRequestDemo}
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Request your personalized demo
                </Button>
              )}
            </div>
          </div>

          <div className="min-w-0">
            <StageMockup id={active.id} />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ---------- Video + CTA ---------- */

function VideoSection({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <section id="video" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeading
          overline="See it in action"
          title={
            <>
              Never lose another <span className="text-primary">lead</span>
            </>
          }
          description="Watch how JobFlow manages leads from first contact to quote."
          align="center"
        />

        <div className="mx-auto max-w-4xl">
          <motion.div
            {...reveal}
            className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-deep-navy shadow-[0_20px_60px_rgba(30,90,152,0.16)] sm:rounded-3xl"
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${jobflowVideo.id}?rel=0`}
              title={jobflowVideo.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </motion.div>

          <motion.div
            {...reveal}
            className="mt-8 flex flex-col gap-6 rounded-2xl border border-border bg-white p-6 shadow-[0_2px_24px_rgba(30,90,152,0.06)] sm:p-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-xl">
              <h3 className="font-heading text-xl font-bold text-wordmark sm:text-2xl">
                Ready to see JobFlow built around your business?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">
                Request a personalized demo and we will show you how JobFlow
                fits the way you work, or watch more walkthroughs on our
                channel.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={onRequestDemo}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Request a Personalized Demo
              </Button>
              <a
                href={jobflowVideo.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-heading text-sm font-semibold transition-all duration-200 focus-visible:outline-none",
                  buttonVariants.outline,
                )}
              >
                Watch more videos
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Page ---------- */

export function JobFlowLanding() {
  const { openStrategyCall } = useStrategyCall();

  const requestDemo = () =>
    openStrategyCall({
      overline: "JobFlow",
      title: "Request Your Personalized Demo",
      submitLabel: "Request My Demo",
      selectedProduct: "JobFlow",
      successMessage:
        "Thank you! We'll reach out shortly to schedule your personalized JobFlow demo.",
    });

  return (
    <>
      <Hero onRequestDemo={requestDemo} />
      <ProblemSection />
      <StatementBand />
      <StopPayingSection onRequestDemo={requestDemo} />
      <ModulesSection />
      <StagesSection onRequestDemo={requestDemo} />
      <VideoSection onRequestDemo={requestDemo} />
      <BrandCTA
        title="Get a personalized JobFlow demo"
        description="Tell us how your business works today. We will show you how JobFlow brings your operations together in one flexible platform, customized around your workflow."
        className="pb-24 pt-10 md:pt-14"
        actions={
          <>
            <Button variant="mint" size="lg" onClick={requestDemo}>
              Request Your Personalized Demo
            </Button>
            <Button href="/contact" variant="outlineDark" size="lg">
              Talk to our team
            </Button>
          </>
        }
      />
    </>
  );
}
