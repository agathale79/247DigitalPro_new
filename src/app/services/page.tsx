import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { brandVoice } from "@/config/brand";
import { BrandCTA } from "@/components/ui/BrandCTA";
import { BLOG_CARD_GRADIENT } from "@/data/blog-posts";
import { serviceHeroImages } from "@/data/service-images";

export const metadata: Metadata = {
  title: "Digital Marketing Services",
  description:
    "Brand strategy, websites, SEO, ads, content, SaaS, AI automation and CRM for entrepreneurs, experts and service businesses.",
};

const services = [
  {
    title: "Brand Strategy",
    subtitle: "Positioning & Identity",
    description:
      "Positioning, identity, and messaging systems that differentiate you and build lasting authority.",
    image: serviceHeroImages.branding,
    href: "/services/branding",
  },
  {
    title: "Website Design",
    subtitle: "Conversion-Focused",
    description:
      "Websites designed for qualified lead generation, authority, and seamless user experience.",
    image: serviceHeroImages["web-development"],
    href: "/services/web-development",
  },
  {
    title: "SEO Optimization",
    subtitle: "Organic Growth",
    description:
      "Technical SEO, on-page strategy, and authority content that drives organic traffic.",
    image: serviceHeroImages.seo,
    href: "/services/seo",
  },
  {
    title: "Meta Ads",
    subtitle: "Paid Social",
    description:
      "Facebook and Instagram campaigns with precise targeting, creative, and optimization.",
    image: serviceHeroImages["social-media"],
    href: "/services/social-media",
  },
  {
    title: "Google Ads",
    subtitle: "High-Intent Demand",
    description:
      "Search, display, and Performance Max campaigns that maximize ad spend ROI.",
    image: serviceHeroImages["digital-marketing"],
    href: "/services/digital-marketing",
  },
  {
    title: "Content & AEO",
    subtitle: "AI Search Visibility",
    description:
      "Content that builds authority plus AEO/GEO for AI-generated answers and results.",
    image: serviceHeroImages["content-marketing"],
    href: "/services/content-marketing",
  },
  {
    title: "SaaS Solutions",
    subtitle: "Product Engineering",
    description:
      "SaaS, CRM and custom platforms, from discovery and design to build and launch.",
    image: serviceHeroImages["saas-solutions"],
    href: "/services/saas-solutions",
  },
  {
    title: "AI & Automation",
    subtitle: "Intelligent Workflows",
    description:
      "AI assistants, WhatsApp integration and workflows that cut repetitive work.",
    image: serviceHeroImages["ai-automation"],
    href: "/services/ai-automation",
  },
  {
    title: "CRM Systems",
    subtitle: "Client Management",
    description:
      "Custom CRM setups for sales pipelines, client management and team collaboration.",
    image: serviceHeroImages["crm-systems"],
    href: "/services/crm-systems",
  },
] as const;

export default function ServicesPage() {
  return (
    <div style={{ background: "var(--gradient-services-page)" }}>
      <section className="px-4 pb-16 pt-28 text-center md:pb-20 md:pt-36">
        <p className="text-overline mb-3">Our Services</p>
        <h1 className="mx-auto max-w-3xl font-heading text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-tight text-wordmark">
          Marketing that brings you leads
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lead text-slate">{brandVoice.servicesIntro}</p>
      </section>

      <section className="pb-16 md:pb-20">
        <h2 className="sr-only">All services</h2>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-5 gap-y-10 px-4 sm:grid-cols-2 sm:px-6 md:gap-x-6 md:gap-y-12 lg:grid-cols-3 lg:px-8">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:border-primary/30 hover:shadow-[0_8px_40px_rgba(30,90,152,0.12)]"
            >
              <div
                className={cn(
                  "relative h-44 w-full overflow-hidden sm:h-48",
                  `bg-linear-to-br ${BLOG_CARD_GRADIENT}`
                )}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-overline mb-2">{service.subtitle}</p>
                <h3 className="font-heading text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{service.description}</p>
                <span className="mt-4 border-t border-border pt-4 font-heading text-sm font-semibold text-primary">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <BrandCTA
        title="Not sure where to start?"
        description="We'll identify your highest-impact growth channels and build a 90-day roadmap - strategy driven by real data, not guesswork."
      />
    </div>
  );
}
