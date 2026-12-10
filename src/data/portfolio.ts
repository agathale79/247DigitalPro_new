export interface PortfolioProject {
  slug: string;
  title: string;
  client: string;
  category: string;
  description: string;
  metric: string;
  metricLabel: string;
  tags: string[];
  /** Card cover image. Cards without one show a brand gradient. */
  image?: string;
  href: string;
  /** True when href points to a static HTML page in /public, not a Next.js route. */
  staticPage?: boolean;
  externalUrl?: string;
  accent: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "sea",
    title: "Sea Education Association",
    client: "Sea Education Association",
    category: "Meta Ads",
    description:
      "Meta lead generation across five program launches: 1,561 program leads from Instagram and Facebook, with cost per lead cut by 90%.",
    metric: "1,561",
    metricLabel: "Program Leads",
    tags: ["Meta Ads", "Lead Generation", "Education"],
    image: "/images/portfolio/sea.jpg",
    href: "/case-studies/sea/index.html",
    staticPage: true,
    accent: "#1e5a98",
  },
  {
    slug: "nashua",
    title: "City of Nashua",
    client: "City of Nashua, NH",
    category: "Organic Social",
    description:
      "Launched the #NashuaHub pages for the Office of Economic Development and grew a brand-new city page to 158K views in 90 days, with no ad spend.",
    metric: "158K",
    metricLabel: "Views in 90 Days",
    tags: ["Organic Social", "Community", "Government"],
    image: "/images/portfolio/nashua.jpg",
    href: "/case-studies/nashua/index.html",
    staticPage: true,
    accent: "#0f766e",
  },
  {
    slug: "onvio",
    title: "Onvio",
    client: "Onvio, LLC",
    category: "Google Ads",
    description:
      "Fixed lead tracking, then ran Google Search Ads for a precision manufacturer: 56 B2B leads at $14.38 each, with cost per lead down 57%.",
    metric: "56",
    metricLabel: "B2B Leads at $14.38 Each",
    tags: ["Google Ads", "B2B Leads", "Manufacturing"],
    image: "/images/portfolio/onvio.jpg",
    href: "/case-studies/onvio/index.html",
    staticPage: true,
    accent: "#1e3a5f",
  },
  {
    slug: "atlantic-awning",
    title: "Atlantic Awning",
    client: "Atlantic Awning",
    category: "Web Development",
    description:
      "Website for a New England awning leader since 1888 - custom commercial and residential shade solutions, from retractable awnings and storefront canopies to pergolas and vestibules across Boston and beyond.",
    metric: "120+",
    metricLabel: "Years of Heritage",
    tags: ["Web Design", "Local SEO", "Commercial"],
    image: "/images/portfolio/atlantic-awning.png",
    href: "/portfolio/atlantic-awning",
    externalUrl: "https://atlantic-awning.com/",
    accent: "#1e5a98",
  },
];

/** @deprecated Use portfolioProjects - kept for homepage showcase compatibility */
export interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  metric: string;
  metricLabel: string;
  gradient: string;
  image?: string;
  href?: string;
  staticPage?: boolean;
}

export const portfolioHighlights: PortfolioItem[] = portfolioProjects.map(
  (project) => ({
    title: project.title,
    category: project.category,
    description: project.description,
    metric: project.metric,
    metricLabel: project.metricLabel,
    gradient: "from-wordmark to-deep-navy",
    image: project.image,
    href: project.href,
    staticPage: project.staticPage,
  })
);
