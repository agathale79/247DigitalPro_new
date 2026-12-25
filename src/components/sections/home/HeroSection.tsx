"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { HeroLaptopScene } from "@/components/sections/home/HeroLaptopScene";
import { BookStrategyCallButton } from "@/components/ui/BookStrategyCallButton";
import { brandVoice } from "@/config/brand";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="pt-28 pb-16 md:pb-20 lg:pb-28 overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex-1 text-center lg:w-[53%] lg:flex-none lg:text-left"
          >
            <p className="text-overline mb-4">
              Digital Marketing · {siteConfig.experienceYears} Years
            </p>

            <h1 className="text-display max-w-2xl mx-auto lg:mx-0 lg:max-xl:!text-[3.25rem]">
              We Build Marketing Systems That Drive{" "}
              <span className="text-primary">Measurable Growth</span>
            </h1>

            <p className="mt-6 text-lead text-slate max-w-xl mx-auto lg:mx-0 lg:max-w-[24rem] xl:max-w-[26rem]">
              {brandVoice.heroLead}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <BookStrategyCallButton
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
              />
              <Button href="/services" variant="outline" size="lg">
                {brandVoice.ctaServices}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative w-full max-w-sm sm:max-w-md mx-auto lg:mx-0 lg:-ml-[8%] lg:w-[55%] xl:-ml-[12%] xl:w-[59%] lg:max-w-none lg:shrink-0"
          >
            <figure aria-label="JobFlow dashboard shown on a laptop (sample data)">
              <HeroLaptopScene />
              <figcaption className="mt-4 text-center text-[11px] text-slate">
                JobFlow dashboard with sample data
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
