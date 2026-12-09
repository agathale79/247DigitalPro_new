export interface PortfolioDetailSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: {
    heading: string;
    bullets: string[];
  }[];
}

export interface PortfolioDetail {
  slug: string;
  title: string;
  client: string;
  category: string;
  heroDescription: string;
  image: string;
  accent: string;
  externalUrl?: string;
  whatIsIt: PortfolioDetailSection;
  howItWorks: PortfolioDetailSection;
  why: PortfolioDetailSection;
  otherInfo: PortfolioDetailSection;
  ctaTitle: string;
  ctaDescription: string;
}

export const portfolioDetails: PortfolioDetail[] = [
  {
    slug: "atlantic-awning",
    title: "Atlantic Awning",
    client: "Atlantic Awning",
    category: "Web Development",
    heroDescription:
      "A modern digital presence for a New England awning leader since 1888 - showcasing custom commercial and residential shade solutions across Boston and beyond.",
    image: "/images/portfolio/atlantic-awning.png",
    accent: "#1e5a98",
    externalUrl: "https://atlantic-awning.com/",
    whatIsIt: {
      title: "What is Atlantic Awning?",
      paragraphs: [
        "Atlantic Awning is a heritage awning company delivering custom commercial and residential shade solutions - from retractable awnings and storefront canopies to pergolas and vestibules.",
        "This project focused on translating decades of craftsmanship into a clear, conversion-focused web experience.",
      ],
      bullets: [
        "Showcase product range and service areas",
        "Highlight 120+ years of industry heritage",
        "Support both residential and commercial buyers",
      ],
    },
    howItWorks: {
      title: "How does it work?",
      paragraphs: [
        "The website guides visitors from discovery to inquiry with a structured, trust-first journey.",
      ],
      bullets: [
        "Visitors explore solutions by use case and product type",
        "Service pages explain offerings with visual proof",
        "Clear calls-to-action drive quote and consultation requests",
        "Local SEO structure helps nearby customers find the business",
      ],
      subsections: [
        {
          heading: "Key Experience Goals",
          bullets: [
            "Fast, mobile-friendly browsing",
            "Professional brand presentation",
            "Easy path to contact and estimates",
          ],
        },
      ],
    },
    why: {
      title: "Why this approach?",
      bullets: [
        "Heritage brands need modern UX without losing credibility",
        "Local service businesses win with clarity and trust signals",
        "Structured content improves discoverability and lead quality",
      ],
      paragraphs: [
        "Placeholder content - full case study details will be updated soon.",
      ],
    },
    otherInfo: {
      title: "Other Information",
      subsections: [
        {
          heading: "Services Highlighted",
          bullets: [
            "Retractable awnings",
            "Storefront canopies",
            "Pergolas and vestibules",
            "Commercial shade systems",
          ],
        },
        {
          heading: "Project Scope",
          bullets: [
            "Website design and development",
            "Local SEO foundations",
            "Conversion-focused page structure",
          ],
        },
      ],
    },
    ctaTitle: "Interested in a Similar Project?",
    ctaDescription:
      "Book a demo to discuss how we can build a high-performing web presence for your business.",
  },
];

export function getPortfolioBySlug(slug: string): PortfolioDetail | undefined {
  return portfolioDetails.find((p) => p.slug === slug);
}

export function getAllPortfolioSlugs(): string[] {
  return portfolioDetails.map((p) => p.slug);
}
