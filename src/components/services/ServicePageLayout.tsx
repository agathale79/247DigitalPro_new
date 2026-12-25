import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BrandCTA } from "@/components/ui/BrandCTA";
import { Button } from "@/components/ui/Button";
import { BookStrategyCallButton } from "@/components/ui/BookStrategyCallButton";
import { brandVoice } from "@/config/brand";
import { cn } from "@/lib/cn";
import { getServiceBySlug } from "@/data/service-details";

interface ServicePageLayoutProps {
  slug: string;
}

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const sectionTitle =
  "font-heading text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-wordmark";

export function ServicePageLayout({ slug }: ServicePageLayoutProps) {
  const service = getServiceBySlug(slug);
  const panel = (id: string) => service.panels.find((p) => p.id === id);
  const overview = panel("overview");
  const offerings = panel("offerings");
  const process = panel("process");
  const cta = panel("cta");
  const Icon = service.icon;

  return (
    <div>
      <section className="pb-14 pt-28 md:pb-20 md:pt-36" style={{ background: service.heroGradient }}>
        <div className={container}>
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 font-heading text-sm font-semibold text-primary hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All Services
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-on-dark">
                  <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <p className="text-overline">{service.subtitle}</p>
                  <h1 className="font-heading text-[clamp(2rem,5vw,3.25rem)] font-bold leading-tight text-wordmark">
                    {service.title}
                  </h1>
                </div>
              </div>
              <p className="font-heading text-[clamp(1.125rem,2.5vw,1.375rem)] font-semibold leading-snug text-wordmark">
                {service.tagline}
              </p>
              <p className="mt-4 max-w-xl text-lead text-slate">{service.description}</p>
              <div className="mt-8">
                <BookStrategyCallButton
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                />
              </div>
              {service.related ? (
                <p className="mt-5 text-slate">
                  {service.related.text}{" "}
                  <Link
                    href={service.related.href}
                    className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline underline-offset-4"
                  >
                    {service.related.linkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-4">
              <div className="relative aspect-[5/3] overflow-hidden rounded-3xl border border-border bg-white shadow-[0_8px_32px_rgba(30,90,152,0.08)]">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  unoptimized={service.heroImage.endsWith(".gif")}
                />
              </div>
              <dl className="grid grid-cols-3 gap-2 sm:gap-4">
                {service.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex min-w-0 flex-col-reverse justify-end rounded-2xl border border-border bg-white p-2 text-center sm:p-4"
                  >
                    <dt className="mt-1 text-xs leading-tight text-slate">{stat.label}</dt>
                    <dd
                      className={cn(
                        "font-heading font-bold text-primary",
                        // Longer values such as "AEO/GEO" need smaller type on phones
                        stat.value.length > 5 ? "text-sm sm:text-xl" : "text-xl sm:text-3xl"
                      )}
                    >
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {offerings?.list && (
        <section className="bg-white py-14 md:py-20">
          <div className={container}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-overline mb-3">What you get</p>
              <h2 className={sectionTitle}>{offerings.title}</h2>
              {overview?.body && <p className="mt-4 text-lead text-slate">{overview.body}</p>}
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {offerings.list.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-deep-mint text-on-dark">
                    <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                  </span>
                  <span className="font-semibold leading-snug text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {process?.bullets && (
        <section className="bg-brand-mint/60 py-14 md:py-20">
          <div className={container}>
            <div className="text-center">
              <p className="text-overline mb-3">How it works</p>
              <h2 className={sectionTitle}>{process.title}</h2>
            </div>
            <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
              {process.bullets.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-border bg-white p-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-on-dark">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-wordmark">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <BrandCTA
        className="py-14 md:py-20"
        title={cta?.title}
        description={cta?.body}
        actions={
          <>
            <BookStrategyCallButton variant="mint" size="lg" />
            <Button href="/services" variant="outlineDark" size="lg">
              {brandVoice.ctaServices}
            </Button>
          </>
        }
      />
    </div>
  );
}
