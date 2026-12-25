"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { trustMetrics } from "@/data/metrics";

/** Real ads and posts from the Sea Education and City of Nashua case studies. */
const work = [
  [
    { file: "named-whales-fluke", alt: "Sea Education Association ad: study whales at sea this summer" },
    { file: "nashua-winter-stroll", alt: "City of Nashua social post for the Winter Stroll" },
  ],
  [
    { file: "nashua-shop-small", alt: "City of Nashua social post: shop small, shop Nashua" },
    { file: "named-hs-parents", alt: "Sea Education Association ad for high school students" },
  ],
  [
    { file: "named-gapyear-parents", alt: "Sea Education Association ad showing students aboard a sailing ship" },
    { file: "nashua-dine-downtown", alt: "City of Nashua social post promoting downtown dining" },
  ],
];

export function TrustMetricsSection() {
  return (
    <section className="py-14 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-overline mb-3">Our Experience</p>
            <h2 className="font-heading font-bold text-wordmark text-[clamp(1.75rem,4vw,2.5rem)] leading-tight">
              {siteConfig.experienceYears} years driving measurable growth
            </h2>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">
              {trustMetrics.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse border-l-4 border-mid-mint pl-4">
                  <dt className="mt-1 text-sm text-slate font-heading font-semibold">{metric.label}</dt>
                  <dd className="text-4xl sm:text-5xl text-ink leading-none tracking-tight font-mono font-medium">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  </dd>
                </div>
              ))}
            </dl>

            <Button href="/portfolio/" variant="outline" size="lg" className="mt-9">
              See our work
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {work.map((column, i) => (
              <div key={i} className={`flex flex-col gap-3 sm:gap-4 ${i === 1 ? "pt-8 sm:pt-12" : ""}`}>
                {column.map((item) => (
                  <Image
                    key={item.file}
                    src={`/case-studies/images/${item.file}.jpg`}
                    alt={item.alt}
                    width={560}
                    height={700}
                    className="aspect-[4/5] w-full rounded-xl object-cover shadow-[0_12px_32px_rgba(13,31,60,0.18)]"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
