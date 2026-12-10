/** Unified card & detail hero gradient (Social Media ROI style) */
export const BLOG_CARD_GRADIENT = "from-mid-mint to-deep-mint";

export interface BlogPostPreview {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  slug: string;
  readTime: string;
  gradient: string;
  image: string;
}

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost extends BlogPostPreview {
  author: string;
  /** ISO date (YYYY-MM-DD) of the last meaningful edit. Defaults to `date`. */
  updated?: string;
  /** Search-result title (aim for 43 characters or fewer; the site name is added). Defaults to `title`. */
  seoTitle?: string;
  /** Meta description for search results and link previews (about 120-155 characters). Defaults to `excerpt`. */
  seoDescription?: string;
  /** Text description of the cover image for screen readers and image search. Defaults to `title`. */
  imageAlt?: string;
  content: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    title:
      "Job Costing Software for Contractors: Inside the Production Board We Built to Kill Spreadsheet Chaos",
    excerpt:
      "Spreadsheets losing you money on every job? See how our custom Production Board gives contractors real-time job costing, scheduling, and P&L tracking.",
    category: "Technology",
    date: "2026-08-06",
    slug: "production-board-job-costing-software-contractors",
    readTime: "6 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/Automation-systems.gif",
    author: "247 Digital Pro Team",
    seoTitle: "Job Costing Software for Contractors",
    seoDescription:
      "See how a custom Production Board gives contractors real-time job costing, scheduling and per-job profit tracking, replacing spreadsheet chaos.",
    imageAlt: "Gears and business icons on a digital screen representing job management and costing software",
    content: [
      {
        paragraphs: [
          "Most contractors run their business on some version of the same setup: a spreadsheet for active jobs, a whiteboard for scheduling, a separate note for labor hours, and a gut feeling about which jobs actually made money. It works, until a job slips through the cracks, a margin gets missed, or the person who \"knows where everything is\" goes on vacation.",
          "That was the exact problem one of our fabrication and installation clients brought to us. They needed one place to track every job from first measurement to final invoice, without hiring a developer or learning enterprise software built for companies ten times their size. So we built them a Production Board: a custom job management system that replaces the spreadsheet stack with a single, live view of the business.",
          "We recently walked through the tool in a full product demo video, and we're breaking down exactly what it does below, because most small and mid-size contractors are dealing with the same operational headache.",
        ],
      },
      {
        heading: "A Live View of Every Active Job",
        paragraphs: [
          "The active jobs dashboard shows every job currently in motion. Click into any job and you get the complete picture in one place: customer details, job type, current stage, and cost data, instead of hunting across five tabs to piece it together.",
        ],
      },
      {
        heading: "Filter by Stage, Type, or Supplier in One Click",
        paragraphs: [
          "Need to know every job waiting on measurements? Filter by \"Measure.\" Want to see what's in design? One click. The board also filters by job type and supplier, and lets you sort orders from highest to lowest value, so managers can spot bottlenecks and prioritize without scrolling through a master list.",
        ],
      },
      {
        heading: "Automatic Profit and Loss, Per Job",
        paragraphs: [
          "This is the feature that usually gets the biggest reaction from contractors: enter material cost and labor cost for a job, and the board calculates profit and loss automatically. No formulas to maintain, no separate accounting spreadsheet to reconcile at month-end.",
        ],
      },
      {
        heading: "A Visual Schedule Grid That Tracks Real Production Stages",
        paragraphs: [
          "Every job moves through its own sequence of stages, and the schedule grid tracks that progress with simple tabs. Finished the fabric stitching stage? Mark it done and the board instantly shows what's complete and what's next. It turns \"where's this job at?\" from a phone call into a five-second glance.",
        ],
      },
      {
        heading: "Fast Job Creation",
        paragraphs: [
          "Adding a new job takes seconds: job number, customer name, job type, and the stages that job requires. No templates to configure, no IT ticket.",
        ],
      },
      {
        heading: "A Completed Jobs Dashboard for the Numbers That Matter",
        paragraphs: [
          "Once a job is finished, it moves into the completed jobs section, where owners can see total jobs completed, total profit, average margin, and total losses at a glance. It's the business-health snapshot most contractors currently have to build by hand once a quarter, available instantly instead.",
        ],
      },
      {
        heading: "Team Access and Labor Rates Built In",
        paragraphs: [
          "Admins control what each team member can see and do, and manage hourly and overtime rates directly in the system. Those rates feed straight into the labor cost calculation for every job, so the P&L numbers stay accurate without manual re-entry.",
        ],
      },
      {
        heading: "Why This Matters Beyond One Client",
        paragraphs: [
          "This project is a good example of what \"marketing systems that drive measurable growth\" actually looks like in practice at 247 Digital Pro. It's not just campaigns and content, it's building the operational tools that let a contractor see their margins clearly enough to make better pricing and hiring decisions. A business that knows exactly which jobs are profitable can market toward more of those jobs and away from the ones quietly losing money.",
          "If your team is still managing jobs, costs, and scheduling across three or four disconnected spreadsheets, that's usually a sign you've outgrown them, not that you need a bigger spreadsheet.",
        ],
      },
    ],
  },
  {
    title: "How AI Is Revolutionizing Digital Marketing in 2026",
    excerpt:
      "Explore how artificial intelligence is reshaping campaign strategies, audience targeting, and content creation for modern businesses.",
    category: "AI Trends",
    date: "2026-05-10",
    slug: "ai-revolutionizing-digital-marketing",
    readTime: "5 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/How AI Is Revolutionizing.webp",
    author: "247 Digital Pro Team",
    seoTitle: "How AI Is Changing Digital Marketing",
    seoDescription:
      "See how AI is changing audience targeting, content creation and campaign optimization in 2026, and what marketing teams should do this quarter.",
    imageAlt: "Robot with a glowing brain graphic representing artificial intelligence in digital marketing",
    content: [
      {
        paragraphs: [
          "Artificial intelligence is no longer a novelty in marketing - it's the infrastructure behind how modern teams plan, launch, and optimize campaigns. From predictive audience modeling to generative creative, AI compresses weeks of manual work into hours while surfacing patterns humans would miss.",
          "For small and mid-size businesses, the opportunity isn't to replace strategy with automation. It's to use AI as a force multiplier so lean teams can compete with enterprises on speed, personalization, and measurement.",
        ],
      },
      {
        heading: "Smarter audience targeting",
        paragraphs: [
          "Machine learning models now analyze thousands of signals - browsing behavior, purchase history, content engagement - to predict who's most likely to convert. Platforms like Google and Meta bake this into their bidding systems, but the real edge comes from feeding them clean first-party data.",
          "Start by consolidating CRM, website, and ad platform data. Tag high-value actions clearly, then let algorithms optimize toward qualified leads rather than cheap clicks.",
        ],
      },
      {
        heading: "Content at scale without losing voice",
        paragraphs: [
          "Generative AI accelerates drafts, outlines, and variant testing. The risk is sounding generic. The fix: train workflows on your brand voice, customer language, and proof points - then use AI for speed while humans edit for accuracy and tone.",
          "Teams that win treat AI as a co-writer, not a replacement. Every published piece should still pass a human quality bar.",
        ],
      },
      {
        heading: "What to do this quarter",
        paragraphs: [
          "Audit one channel where you're spending the most - paid search, Meta, or email - and identify one workflow AI can accelerate without sacrificing quality.",
          "Document baseline metrics before you change anything. AI-driven improvements only matter if you can prove lift in leads, CPA, or revenue - not just impressions.",
        ],
      },
    ],
  },
  {
    title: "10 SEO Strategies That Actually Drive Organic Growth",
    excerpt:
      "Stop chasing algorithm updates. These proven SEO fundamentals deliver compounding traffic gains quarter after quarter.",
    category: "SEO",
    date: "2026-05-05",
    slug: "seo-strategies-drive-growth",
    readTime: "2 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/10 SEO Strategies.webp",
    author: "247 Digital Pro Team",
    seoTitle: "10 SEO Strategies That Drive Organic Growth",
    seoDescription:
      "Ten SEO strategies that work: keywords, quality content, on-page SEO, speed, backlinks, local SEO, mobile, internal links, AEO and tracking.",
    imageAlt: "Person searching on Google with a laptop, illustrating search engine optimization",
    content: [
      {
        paragraphs: [
          "SEO in 2026 rewards sites that solve real problems clearly - not pages stuffed with keywords. Search engines and AI answer engines both favor depth, structure, and trust signals over tricks.",
          "These ten strategies focus on fundamentals that compound: technical health, intent-matched content, and authority that earns links and citations over time.",
        ],
      },
      {
        heading: "1. Target the Right Keywords",
        paragraphs: [
          "Research relevant keywords your ideal customers are searching for and focus on search intent.",
        ],
      },
      {
        heading: "2. Create High-Quality Content",
        paragraphs: [
          "Publish valuable, informative, and engaging content that answers your audience's questions.",
        ],
      },
      {
        heading: "3. Optimize On-Page SEO",
        paragraphs: [
          "Improve title tags, meta descriptions, headings, URLs, and image alt text.",
        ],
      },
      {
        heading: "4. Improve Website Speed",
        paragraphs: [
          "Optimize images, reduce unnecessary scripts, and improve loading times for a better user experience.",
        ],
      },
      {
        heading: "5. Build Quality Backlinks",
        paragraphs: [
          "Earn links from trusted, relevant websites to strengthen your domain authority.",
        ],
      },
      {
        heading: "6. Focus on Local SEO",
        paragraphs: [
          "Optimize your Google Business Profile, collect customer reviews, and maintain consistent business information.",
        ],
      },
      {
        heading: "7. Optimize for Mobile Devices",
        paragraphs: [
          "Ensure your website is responsive, easy to navigate, and user-friendly on smartphones.",
        ],
      },
      {
        heading: "8. Use Internal Linking",
        paragraphs: [
          "Connect related pages and blog posts to help visitors and search engines discover your content.",
        ],
      },
      {
        heading: "9. Optimize for AI Search (AEO)",
        paragraphs: [
          "Structure content with clear answers, FAQs, and authoritative information to improve visibility in AI-powered search results.",
        ],
      },
      {
        heading: "10. Track, Analyze & Improve",
        paragraphs: [
          "Monitor organic traffic, keyword rankings, clicks, and conversions using Google Analytics 4 and Google Search Console.",
        ],
      },
    ],
  },
  // No image yet - hidden until asset is added
  // {
  //   title: "AEO: Appear in AI-Generated Answers",
  //   excerpt:
  //     "Structured content strategy for ChatGPT, Perplexity, and voice search - where your customers are searching next.",
  //   category: "AEO",
  //   date: "2026-04-28",
  //   slug: "aeo-ai-generated-answers",
  //   readTime: "9 min read",
  //   gradient: BLOG_CARD_GRADIENT,
  //   image: "",
  //   author: "247 Digital Pro Team",
  //   content: [
  //     {
  //       paragraphs: [
  //         "Answer Engine Optimization (AEO) is how brands show up when users ask ChatGPT, Perplexity, Google AI Overviews, or voice assistants for recommendations - not just when they type keywords into a search box.",
  //         "The goal is to become the cited, trusted source for questions your buyers actually ask.",
  //       ],
  //     },
  //     {
  //       heading: "Structure pages for machine readability",
  //       paragraphs: [
  //         "Lead with direct answers in the first 40–60 words, then expand with context. Use clear H2/H3 hierarchy, bullet lists, tables, and FAQ blocks that mirror natural-language questions.",
  //         "Add FAQ and Organization schema where appropriate. Structured data helps machines parse your content and associate it with your brand entity.",
  //       ],
  //     },
  //     {
  //       heading: "Strengthen entity signals",
  //       paragraphs: [
  //         "Consistent business name, address, and phone across your site and listings matter. Author bios, About pages, and third-party mentions reinforce who you are and what you're known for.",
  //         "LLMs weigh corroboration - if multiple reputable sources mention your brand in the context of a topic, you're more likely to appear in synthesized answers.",
  //       ],
  //     },
  //     {
  //       heading: "Measure what matters",
  //       paragraphs: [
  //         "Track branded search lift, referral traffic from AI platforms, and manual spot-checks of target queries monthly. AEO is still evolving, but early movers build citation moats competitors struggle to displace.",
  //       ],
  //     },
  //   ],
  // },
  {
    title: "Why Your Business Needs Measurable Marketing Systems",
    excerpt:
      "Disconnected tactics cost deals. Learn how qualified leads, attribution, and optimization compound growth.",
    category: "Strategy",
    date: "2026-04-20",
    slug: "measurable-marketing-systems",
    readTime: "6 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Why Your Business (1).webp",
    author: "247 Digital Pro Team",
    seoTitle: "Why You Need Measurable Marketing Systems",
    seoDescription:
      "Disconnected tactics cost deals. Learn how to define your key metrics and connect your tools so every marketing effort ties to leads and revenue.",
    imageAlt: "Marketing team reviewing funnel, attribution and customer journey reports around a table",
    content: [
      {
        paragraphs: [
          "Posting on social, running ads, and publishing blog content without a connected system is activity - not growth. Measurable marketing ties every tactic to pipeline, revenue, and repeatable playbooks.",
          "When channels operate in silos, you can't tell which efforts drive qualified leads or which campaigns waste budget. Systems fix that.",
        ],
      },
      {
        heading: "Define your north-star metrics",
        paragraphs: [
          "Pick a small set: qualified leads, cost per acquisition, conversion rate by stage, and revenue influenced. Vanity metrics like impressions and followers only matter if they correlate with these outcomes.",
        ],
      },
      {
        heading: "Connect tools end to end",
        paragraphs: [
          "Website forms, ad platforms, CRM, and analytics should share UTM discipline and conversion events. A lead should be traceable from first click to closed deal.",
          "Monthly reviews should answer: what worked, what didn't, and what we're changing next - backed by data, not opinions.",
        ],
      },
    ],
  },
  {
    title: "Social Media ROI: Metrics That Matter",
    excerpt:
      "Vanity likes won't pay the bills. Focus on engagement quality, conversion paths, and attribution models that prove channel value.",
    category: "Social Media",
    date: "2026-04-15",
    slug: "social-media-roi-metrics",
    readTime: "5 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Social Media ROI.webp",
    author: "247 Digital Pro Team",
    seoTitle: "Social Media ROI: Metrics That Matter",
    seoDescription:
      "Likes don't pay the bills. Learn which social media metrics prove ROI: engagement quality, conversion paths and proper attribution.",
    imageAlt: "Hand holding a phone that shows a social media engagement dashboard with likes, comments and shares",
    content: [
      {
        paragraphs: [
          "Social platforms optimize for time on site - not your revenue. To prove ROI, you need metrics tied to business outcomes: clicks to site, form fills, booked calls, and assisted conversions.",
        ],
      },
      {
        heading: "Engagement quality over volume",
        paragraphs: [
          "Save rate, shares, profile visits, and link clicks matter more than raw likes. Content that drives action signals platform algorithms to show you to more of the right people.",
        ],
      },
      {
        heading: "Attribute conversions properly",
        paragraphs: [
          "Use UTM parameters on every bio link and ad. Compare last-click vs. assisted conversions in GA4 so social gets credit when it influences a journey that closes elsewhere.",
          "Report monthly: spend, reach, site sessions, leads, and CPA - in one slide stakeholders can understand.",
        ],
      },
    ],
  },
  {
    title: "Content Marketing Playbook for Service Businesses",
    excerpt:
      "A practical framework for thought leadership, case studies, and SEO content that attracts qualified buyers.",
    category: "Content",
    date: "2026-04-08",
    slug: "content-marketing-service-business",
    readTime: "8 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Content Marketing Playbook (1).webp",
    author: "247 Digital Pro Team",
    seoTitle: "Content Marketing for Service Businesses",
    seoDescription:
      "A practical content marketing playbook for service businesses: map content to the buyer journey and turn proof into case studies and assets.",
    imageAlt: "Woman planning a content strategy and calendar with sticky notes while drafting a blog post",
    content: [
      {
        paragraphs: [
          "Service businesses win content marketing when they answer buyer questions at every stage - and prove outcomes with real examples. Generic industry news rarely converts; specific, helpful content does.",
        ],
      },
      {
        heading: "Map content to the buyer journey",
        paragraphs: [
          "Awareness: problem-focused articles and short videos. Consideration: comparisons, process explainers, and FAQs. Decision: case studies, testimonials, and clear service pages with CTAs.",
          "Each piece should have one job and one next step - read another article, book a call, or request a quote.",
        ],
      },
      {
        heading: "Repurpose proof into assets",
        paragraphs: [
          "Turn client wins into case studies, pull quotes into social snippets, and extract data points for landing pages. One delivered project can fuel a month of content if you plan reuse upfront.",
        ],
      },
    ],
  },
  {
    title: "Web Performance: Core Web Vitals Explained",
    excerpt:
      "LCP, INP, and CLS demystified - plus actionable fixes to improve rankings, conversions, and user experience on any stack.",
    category: "Technology",
    date: "2026-03-28",
    slug: "core-web-vitals-explained",
    readTime: "7 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Web Performance Core (1).webp",
    author: "247 Digital Pro Team",
    seoTitle: "Core Web Vitals Explained: LCP, INP, CLS",
    seoDescription:
      "LCP, INP and CLS explained in plain English, with practical fixes to speed up your site and improve rankings, conversions and user experience.",
    imageAlt: "Dark monitor showing website performance metrics and code",
    content: [
      {
        paragraphs: [
          "Core Web Vitals are Google's user-experience metrics: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). They affect rankings and - more importantly - whether visitors stay and convert.",
        ],
      },
      {
        heading: "LCP: load the main content fast",
        paragraphs: [
          "Optimize hero images (WebP/AVIF, proper sizing), preload critical fonts, and reduce server response time. LCP should hit under 2.5 seconds on mobile for a good score.",
        ],
      },
      {
        heading: "INP: keep interactions responsive",
        paragraphs: [
          "Break up long JavaScript tasks, defer non-critical scripts, and audit third-party widgets that block the main thread. Users notice lag on forms and menus before Google flags it.",
        ],
      },
      {
        heading: "CLS: stop layout jumping",
        paragraphs: [
          "Set width and height on images and embeds, reserve space for ads and banners, and avoid injecting content above existing UI after load. Stable layouts feel professional and reduce bounce.",
        ],
      },
    ],
  },
  // No image yet - hidden until asset is added
  // {
  //   title: "5 Branding Mistakes That Kill Trust",
  //   excerpt:
  //     "Inconsistent visuals, weak messaging, and poor UX signal amateurism. Here's how to build a cohesive brand customers remember.",
  //   category: "Branding",
  //   date: "2026-03-15",
  //   slug: "branding-mistakes-kill-trust",
  //   readTime: "6 min read",
  //   gradient: BLOG_CARD_GRADIENT,
  //   image: "",
  //   author: "247 Digital Pro Team",
  //   content: [
  //     {
  //       paragraphs: [
  //         "Trust is built in seconds and lost just as fast. For service businesses, brand isn't just a logo - it's every touchpoint from your website to your proposal deck.",
  //       ],
  //     },
  //     {
  //       heading: "Inconsistent visual identity",
  //       paragraphs: [
  //         "Mixed fonts, off-brand colors, and stretched logos signal carelessness. Document a simple brand kit: logo lockups, primary palette, typography, and spacing - then enforce it everywhere.",
  //       ],
  //     },
  //     {
  //       heading: "Vague or generic messaging",
  //       paragraphs: [
  //         "We help businesses grow isn't a position. Clarify who you serve, what outcome you deliver, and why you're different - in language your ideal client would actually use.",
  //       ],
  //     },
  //     {
  //       heading: "Ignoring mobile experience",
  //       paragraphs: [
  //         "If your site looks broken on a phone, prospects assume your work quality matches. Responsive design and fast load times are baseline brand expectations in 2026.",
  //       ],
  //     },
  //   ],
  // },
];

export const allPosts: BlogPostPreview[] = blogPosts;

export const featuredPosts = blogPosts.slice(0, 3);
export const latestPosts = blogPosts.slice(0, 3);

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

/** URL-safe id for a section heading, used for table-of-contents anchors. */
export function sectionId(heading: string, index: number): string {
  const id = heading
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return id || `section-${index + 1}`;
}

/** Up to `limit` other posts: same category first, then the most recent. */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(slug);
  const others = blogPosts.filter((p) => p.slug !== slug);
  const sameCategory = others.filter((p) => p.category === current?.category);
  const rest = others.filter((p) => p.category !== current?.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
