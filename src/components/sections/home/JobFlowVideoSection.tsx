"use client";

import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useStrategyCall } from "@/components/layout/StrategyCallPopup";
import { Button } from "@/components/ui/Button";
import { jobflowMeta } from "@/data/jobflow";
import { jobflowVideo } from "@/data/jobflow-landing";

export function JobFlowVideoSection() {
  const { openStrategyCall } = useStrategyCall();

  const requestDemo = () =>
    openStrategyCall({
      overline: jobflowMeta.name,
      title: "Request Your Personalized Demo",
      submitLabel: "Request My Demo",
      selectedProduct: jobflowMeta.name,
      successMessage:
        "Thank you! We'll reach out shortly to schedule your personalized JobFlow demo.",
    });

  return (
    <section className="bg-brand-mint/60 py-14 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
          <div>
            <p className="text-overline mb-3">See {jobflowMeta.name} in action</p>
            <h2 className="font-heading font-bold text-wordmark text-[clamp(1.75rem,4vw,2.25rem)] leading-tight">
              Never lose another lead
            </h2>
            <p className="mt-4 text-lead text-slate leading-relaxed">
              Watch how {jobflowMeta.name} manages leads from first contact to quote,
              with follow-ups, site visits and job tracking in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" onClick={requestDemo}>
                {jobflowMeta.demoCta}
              </Button>
              <Button href="/products/jobflow/" variant="outline" size="lg">
                Explore {jobflowMeta.name}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </div>

          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-deep-navy shadow-[0_20px_60px_rgba(30,90,152,0.16)]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${jobflowVideo.id}?rel=0`}
              title={jobflowVideo.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
