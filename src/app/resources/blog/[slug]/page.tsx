import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ListOrdered } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BrandCTA } from "@/components/ui/BrandCTA";
import { BookStrategyCallButton } from "@/components/ui/BookStrategyCallButton";
import { BlogCard } from "@/components/sections/resources/BlogCard";
import {
  getAllPostSlugs,
  getPostBySlug,
  getRelatedPosts,
  sectionId,
} from "@/data/blog-posts";
import { siteConfig } from "@/config/site";
import { logoAssets } from "@/config/logo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const blogUrl = `${siteConfig.url}/resources/blog/`;

function absoluteImage(image: string): string | undefined {
  if (!image) return undefined;
  return image.startsWith("http") ? image : `${siteConfig.url}${encodeURI(image)}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  const url = `${blogUrl}${post.slug}/`;
  const image = absoluteImage(post.image);
  const seoTitle = post.seoTitle ?? post.title;
  const seoDescription = post.seoDescription ?? post.excerpt;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: seoTitle,
      description: seoDescription,
      url,
      siteName: siteConfig.name,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      images: image ? [{ url: image, alt: post.imageAlt ?? post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const url = `${blogUrl}${post.slug}/`;
  const image = absoluteImage(post.image);
  const related = getRelatedPosts(post.slug, 3);

  const toc = post.content
    .map((section, i) =>
      section.heading
        ? { id: sectionId(section.heading, i), title: section.heading }
        : null
    )
    .filter((item): item is { id: string; title: string } => item !== null);

  // Put one call to action roughly halfway through longer articles.
  const ctaAfter =
    post.content.length >= 4 ? Math.ceil(post.content.length / 2) - 1 : -1;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription ?? post.excerpt,
      image: image ? [image] : undefined,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      articleSection: post.category,
      author: { "@type": "Organization", name: post.author, url: siteConfig.url },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so post text can never close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* ---------- Header ---------- */}
      <header className="bg-white pb-8 pt-28 md:pb-10 md:pt-32">
        <Container className="max-w-6xl">
          <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/resources/blog" className="hover:text-primary">
                  Blog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="line-clamp-1 max-w-[16rem] text-ink sm:max-w-md">
                {post.title}
              </li>
            </ol>
          </nav>

          <span className="inline-block rounded-full bg-pale-blue px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {post.category}
          </span>

          <h1 className="mt-4 font-heading text-[clamp(1.875rem,4.2vw,3rem)] font-bold leading-[1.15] tracking-tight text-wordmark text-balance">
            {post.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate text-pretty">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate">
            <span className="font-semibold text-ink">{post.author}</span>
            <span aria-hidden className="h-1 w-1 rounded-full bg-border" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden className="h-1 w-1 rounded-full bg-border" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {post.readTime}
            </span>
            {post.updated && post.updated !== post.date && (
              <>
                <span aria-hidden className="h-1 w-1 rounded-full bg-border" />
                <span>
                  Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              </>
            )}
          </div>

          {post.image && (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-linear-to-br from-mid-mint to-deep-mint">
              <Image
                src={post.image}
                alt={post.imageAlt ?? post.title}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}
          </div>
        </Container>
      </header>

      {/* ---------- Body ---------- */}
      <section className="bg-white pb-16 pt-4 md:pb-20">
        <Container className="max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <article className="min-w-0 max-w-3xl">
              {toc.length > 1 && (
                <details className="mb-10 rounded-xl border border-border bg-surface p-4 lg:hidden">
                  <summary className="flex cursor-pointer items-center gap-2 font-heading text-sm font-semibold text-wordmark">
                    <ListOrdered className="h-4 w-4" aria-hidden />
                    In this article
                  </summary>
                  <ol className="mt-3 space-y-2 text-sm">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} className="text-slate hover:text-primary">
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              <div className="space-y-10">
                {post.content.map((section, i) => (
                  <div key={i} className="space-y-10">
                    <section
                      id={section.heading ? sectionId(section.heading, i) : undefined}
                      className="scroll-mt-28"
                    >
                      {section.heading && (
                        <h2 className="mb-4 font-heading text-2xl font-bold leading-snug text-wordmark sm:text-[1.75rem]">
                          {section.heading}
                        </h2>
                      )}
                      <div className="space-y-5">
                        {section.paragraphs.map((paragraph, j) => (
                          <p
                            key={j}
                            className="text-[1.0625rem] leading-[1.85] text-ink"
                          >
                            {paragraph}
                          </p>
                        ))}
                        {section.list && (
                          <ul className="space-y-2.5 pl-6 text-[1.0625rem] leading-[1.75] text-ink marker:text-primary list-disc">
                            {section.list.map((item, k) => {
                              // "Label: text" items get a bold label.
                              const split = item.indexOf(": ");
                              const hasLabel = split > 0 && split <= 40;
                              return (
                                <li key={k}>
                                  {hasLabel ? (
                                    <>
                                      <strong className="font-semibold text-wordmark">
                                        {item.slice(0, split + 1)}
                                      </strong>
                                      {item.slice(split + 1)}
                                    </>
                                  ) : (
                                    item
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    </section>

                    {i === ctaAfter && (
                      <aside className="rounded-2xl border border-primary/20 bg-pale-blue/40 p-6 sm:p-8">
                        <p className="font-heading text-lg font-bold text-wordmark sm:text-xl">
                          Want help putting this into practice?
                        </p>
                        <p className="mt-2 text-slate">
                          Book a free strategy call and we will walk through what
                          this means for your business.
                        </p>
                        <div className="mt-5">
                          <BookStrategyCallButton variant="primary" size="md" />
                        </div>
                      </aside>
                    )}
                  </div>
                ))}
              </div>

              {/* Author box */}
              <div className="mt-14 flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <Image
                  src={logoAssets.icon}
                  alt="247 Digital Pro"
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 object-contain"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                    Written by
                  </p>
                  <p className="font-heading text-base font-bold text-wordmark">
                    {post.author}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate">
                    {siteConfig.experienceYears} years helping entrepreneurs and
                    small businesses build marketing systems that drive measurable
                    growth.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/resources/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                  More articles
                </Link>
              </div>
            </article>

            {/* Sticky side panel (desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-6">
                {toc.length > 1 && (
                  <nav
                    aria-label="In this article"
                    className="rounded-2xl border border-border bg-white p-5"
                  >
                    <p className="mb-3 flex items-center gap-2 font-heading text-sm font-bold text-wordmark">
                      <ListOrdered className="h-4 w-4" aria-hidden />
                      In this article
                    </p>
                    <ol className="space-y-2.5 border-l border-border text-sm">
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="-ml-px block border-l-2 border-transparent pl-3 leading-snug text-slate transition-colors hover:border-primary hover:text-primary"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}

                <div className="surface-dark rounded-2xl bg-deep-navy p-5">
                  <p className="font-heading text-base font-bold">
                    Ready to grow with a plan?
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    Talk to our team about your goals.
                  </p>
                  <div className="mt-4">
                    <BookStrategyCallButton variant="mint" size="sm" />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ---------- Related articles ---------- */}
      {related.length > 0 && (
        <section className="bg-surface py-14 md:py-20">
          <Container>
            <h2 className="mb-8 font-heading text-2xl font-bold text-wordmark sm:text-3xl">
              Keep reading
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <BrandCTA
        title="Turn insights into measurable growth"
        description="Ready to apply these strategies? Book a free strategy call with our team."
        className="pt-14 pb-24 bg-surface"
      />
    </>
  );
}
