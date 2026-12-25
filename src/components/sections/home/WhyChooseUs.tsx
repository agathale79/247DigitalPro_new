"use client";

import { BookStrategyCallButton } from "@/components/ui/BookStrategyCallButton";
import { motion } from "framer-motion";
import { Bot, Target, Users } from "lucide-react";

const differentiators = [
  {
    icon: Target,
    title: "Results you can measure",
    description: "Every plan ties back to leads and revenue.",
  },
  {
    icon: Users,
    title: "One team, start to finish",
    description: "Strategy, creative, SEO and ads together.",
  },
  {
    icon: Bot,
    title: "Found in AI search",
    description: "Show up in AI answers, not just Google links.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-linear-to-b from-white via-pale-blue/20 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-overline mb-3">Why Partner With Us</p>
          <h2 className="font-heading font-bold text-wordmark text-[clamp(2rem,4vw,2.75rem)] leading-[1.1]">
            Your Strategic Growth <span className="text-primary">Partner</span>
          </h2>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {differentiators.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex items-start gap-4 rounded-2xl border border-border bg-white p-6 shadow-[0_2px_16px_rgba(30,90,152,0.04)] md:flex-col md:items-center md:p-8 md:text-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pale-blue text-primary">
                <item.icon className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <h3 className="font-heading text-lg font-bold leading-snug text-ink">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{item.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <BookStrategyCallButton variant="primary" size="lg" />
        </div>
      </div>
    </section>
  );
}
