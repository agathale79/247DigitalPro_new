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
  /** Optional bullet list shown after the paragraphs. "Label: text" items get a bold label. */
  list?: string[];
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
    title: "Local SEO for Service Businesses: How to Get Found by Customers Near You",
    excerpt:
      "A practical local SEO plan for contractors and service companies: Google Business Profile, reviews, service pages, local proof and the numbers that show it is working.",
    category: "SEO",
    date: "2026-12-10",
    slug: "local-seo-service-businesses",
    readTime: "9 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Local SEO Guide.webp",
    author: "247 Digital Pro Team",
    seoTitle: "Local SEO for Service Businesses: A Guide",
    seoDescription:
      "How contractors and service businesses get found on Google Maps and in local search: Business Profile, reviews, service pages, citations and tracking.",
    imageAlt:
      "Illustration of a Google local search for plumber near me, showing a map with pins and three business listings with star ratings",
    content: [
      {
        paragraphs: [
          "When someone searches for a plumber, an electrician, a roofer or an awning installer, they are not browsing. They have a problem, they want it solved soon, and they usually call one of the first businesses they see. For a service company, those first results are often a map with three listings on top, and being one of those three can decide whether your phone rings this week.",
          "That is what local SEO is: making your business easy for Google to understand, trust and show to people searching in your area. It is different from general SEO, which is mostly about pages competing for rankings anywhere. Local SEO is about being the obvious choice for a specific place and a specific service.",
          "This guide walks through the practical steps in the order we would do them for a service business, plus how to tell whether it is working. You do not need a big budget to start. Most of the early wins come from doing the basics carefully and consistently.",
        ],
      },
      {
        heading: "How Google Decides Who Shows Up Locally",
        paragraphs: [
          "Google has said that local results are based mainly on three things. Knowing them makes every step below easier to prioritize.",
        ],
        list: [
          "Relevance: how well your business matches what the person searched for. A complete profile and clear service pages help here.",
          "Distance: how close your business is to the searcher, or to the area they named. You cannot change where you are, but you can be clear about where you work.",
          "Prominence: how well known and trusted your business appears. Reviews, mentions around the web and the quality of your website all feed into this.",
        ],
      },
      {
        heading: "Step 1: Claim and Complete Your Google Business Profile",
        paragraphs: [
          "Your Google Business Profile is the single most important local SEO asset you have. It is the listing that appears on Google Maps and in the local results, and it is free. If you have not claimed and verified it, start there.",
          "Then fill in everything, not just the minimum. Incomplete profiles lose out to complete ones, and the details are what customers use to choose between you and the next listing.",
        ],
        list: [
          "Business name: use your real, everyday business name exactly as it appears on your signs and invoices. Adding keywords to the name can get a listing suspended.",
          "Categories: pick the most accurate primary category, then add secondary ones for the other services you offer.",
          "Service areas and hours: list the towns you actually serve and keep your hours current, including holidays.",
          "Services and description: add each service you offer with a short plain description of what it includes.",
          "Photos: upload real photos of your team, your vehicles and finished jobs. Add new ones regularly.",
          "Posts and updates: share offers, seasonal tips or recent projects so the profile does not look abandoned.",
        ],
      },
      {
        heading: "Step 2: Get Reviews and Respond to Them",
        paragraphs: [
          "Reviews are a large part of prominence, and they are also what a customer reads before deciding to call. A business with a steady flow of recent, genuine reviews usually beats one with a few old ones, even if the older business is better in other ways.",
          "The most reliable way to get reviews is simply to ask at the right moment, right after a job is finished and the customer is happy. Make it easy by sending a direct link to your review form by text or email.",
        ],
        list: [
          "Ask every happy customer: build it into your job completion routine so it does not depend on anyone remembering.",
          "Send the direct link: fewer steps means more reviews.",
          "Reply to every review: thank people by name and mention the work. It shows future customers that someone is paying attention.",
          "Handle bad reviews calmly: respond politely, offer to fix the issue offline and never argue in public.",
          "Never buy or fake reviews: it breaks Google's rules and customers can usually tell.",
        ],
      },
      {
        heading: "Step 3: Keep Your Name, Address and Phone Consistent",
        paragraphs: [
          "Google compares the details it finds about your business across the web. If your name, address and phone number are written one way on your website, another way on Facebook and a third way in an old directory, it becomes harder for Google to be confident that they all describe the same company.",
          "Pick one exact format and use it everywhere: your website footer and contact page, your Business Profile, social profiles and the main directories that matter in your industry. Fix old listings with a former address or an old phone number first, since those cause the most confusion. If you recently changed your number, this is the time to update it everywhere.",
        ],
      },
      {
        heading: "Step 4: Build a Page for Each Service and Each Area",
        paragraphs: [
          "A single services page that lists everything you do rarely ranks well for any one thing. Google and customers both prefer a focused page that answers a specific question, such as emergency drain cleaning in a particular town.",
          "Create one page for each main service, and where it makes sense, a page for each major area you serve. Each page should be genuinely useful, not a copy of the others with the town name swapped.",
        ],
        list: [
          "A clear heading: say the service and the place in plain words.",
          "What is included: describe the work, the process and what the customer can expect.",
          "Real local detail: mention neighborhoods, common problems in the area and jobs you have done there.",
          "Proof: add photos, reviews and a short project example.",
          "A clear next step: a visible phone number and a simple quote request form.",
        ],
      },
      {
        heading: "Step 5: Show Local Proof on Your Website",
        paragraphs: [
          "Prominence is not only about what other sites say about you. Your own site should make it obvious that you are a real business that does real work nearby. Photos of actual jobs, short case studies, testimonials with first names and towns, and a page about who you are and how long you have been in business all help visitors trust you, which is what turns a search into a call.",
          "These pages also give Google more evidence to work with. A site that shows real projects in real places is easier to rank for those places than a generic one.",
        ],
      },
      {
        heading: "Step 6: Earn Local Links and Mentions",
        paragraphs: [
          "Links from other local websites are a strong signal that your business is established in the community. You do not need hundreds of them. A handful of relevant ones is often enough to make a difference.",
        ],
        list: [
          "Local organizations: chambers of commerce, trade associations and business groups usually list their members.",
          "Sponsorships and events: a youth team, a charity event or a local fair often comes with a mention on the organizer's site.",
          "Suppliers and partners: manufacturers and suppliers sometimes list approved installers or dealers.",
          "Local news and blogs: a useful tip, a project story or a community contribution can earn coverage.",
        ],
      },
      {
        heading: "Step 7: Make It Easy to Call or Book",
        paragraphs: [
          "Most local searches happen on a phone, often in a hurry. If your site loads slowly, hides the phone number or makes someone fill out a long form before they can reach you, the visitor will go back and call the next result.",
          "Put a tap-to-call number at the top of every page, keep forms short and make sure the site loads quickly on mobile. Ranking higher only helps if the page then makes it easy to take the next step.",
        ],
      },
      {
        heading: "How to Tell Whether Local SEO Is Working",
        paragraphs: [
          "Rankings in the map results can look different from one person and one street to the next, so do not rely on a single check. Track the actions that actually bring in business, and look at them month over month.",
        ],
        list: [
          "Calls: the number of calls from your Business Profile and from your website.",
          "Direction requests: a strong sign that people are planning to visit.",
          "Website clicks: visits that start from your profile.",
          "Form submissions: quote requests and booking forms from local pages.",
          "Reviews: how many new ones you earn each month and your average rating.",
          "Search Console: the queries and pages that bring local visitors to your site.",
        ],
      },
      {
        heading: "Common Local SEO Mistakes",
        paragraphs: [
          "Most of the trouble we see is not advanced. It is the basics left half finished.",
        ],
        list: [
          "An unclaimed or unverified profile: someone else, or nobody, controls what customers see.",
          "Stuffing keywords into the business name: it can lead to a suspended listing.",
          "Inconsistent contact details: old numbers and addresses linger and confuse both customers and Google.",
          "One page for every service and town: it ranks for none of them well.",
          "Ignoring reviews: unanswered feedback, good or bad, looks like neglect.",
          "Setting it up once and walking away: local SEO rewards steady, ongoing effort.",
        ],
      },
      {
        heading: "Common Questions",
        paragraphs: [
          "How long does local SEO take? Profile fixes and new reviews can start helping within weeks, while service pages and links usually take a few months to show clearly. Competitive areas take longer.",
          "Do I need a physical storefront? Not always. Many service businesses work from a base and travel to customers, and Google allows service area businesses. The rules for how you list your address are specific, so read them before you set up the profile.",
          "Is local SEO worth it if I already get referrals? Yes. Referrals are valuable but hard to scale, and people who are referred to you still search for you before they call. A strong local presence supports both.",
          "Can I do this myself? The basics, such as claiming your profile, asking for reviews and fixing contact details, are well within reach for most owners. A specialist helps most with the service pages, links and tracking.",
        ],
      },
      {
        heading: "Where to Start",
        paragraphs: [
          "If this feels like a lot, begin with the three things that move the needle fastest: complete your Google Business Profile, set up a simple routine to ask every happy customer for a review, and make your phone number and address identical everywhere. After that, add service pages one at a time, starting with the work you most want more of.",
          "If you would like help turning this into a plan for your business, our team builds local SEO and lead generation systems for service companies. Book a strategy call and we will look at where you stand today.",
        ],
      },
    ],
  },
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
    readTime: "6 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/How AI Is Revolutionizing.webp",
    author: "247 Digital Pro Team",
    updated: "2026-12-09",
    seoTitle: "How AI Is Changing Digital Marketing",
    seoDescription:
      "See how AI is changing audience targeting, content creation and campaign optimization in 2026, and what marketing teams should do this quarter.",
    imageAlt: "Robot with a glowing brain graphic representing artificial intelligence in digital marketing",
    content: [
      {
        paragraphs: [
          "Artificial intelligence is no longer a novelty in marketing. It is the infrastructure behind how modern teams plan, launch, and optimize campaigns. From predictive audience modeling to generative creative, AI compresses weeks of manual work into hours while surfacing patterns humans would miss.",
          "For small and mid-size businesses, the opportunity isn't to replace strategy with automation. It's to use AI as a force multiplier so lean teams can compete with enterprises on speed, personalization, and measurement.",
          "This guide covers where AI is genuinely useful in 2026, where it still needs a human in charge, and a practical plan for putting it to work this quarter without wasting budget.",
        ],
      },
      {
        heading: "Smarter audience targeting",
        paragraphs: [
          "Machine learning models now analyze thousands of signals, including browsing behavior, purchase history, and content engagement, to predict who's most likely to convert. Platforms like Google and Meta bake this into their bidding systems, but the real edge comes from feeding them clean first-party data.",
          "Start by consolidating CRM, website, and ad platform data. Tag high-value actions clearly, then let algorithms optimize toward qualified leads rather than cheap clicks.",
          "A few things make targeting work better with AI-driven ad platforms:",
        ],
        list: [
          "Clean conversion data: send real outcomes such as booked calls, quotes and sales, not just page views or form starts.",
          "Customer lists: upload your best customers so platforms can find similar people, within the privacy rules that apply to you.",
          "Broad targeting with strong signals: let the algorithm explore, but give it accurate goals and creative that filters out the wrong audience.",
          "Patience: automated bidding needs a learning period, so avoid changing budgets and goals every few days.",
        ],
      },
      {
        heading: "Content at scale without losing voice",
        paragraphs: [
          "Generative AI accelerates drafts, outlines, and variant testing. The risk is sounding generic. The fix: train workflows on your brand voice, customer language, and proof points, then use AI for speed while humans edit for accuracy and tone.",
          "Teams that win treat AI as a co-writer, not a replacement. Every published piece should still pass a human quality bar.",
          "Good uses for AI in content include turning a long article into email, social and video scripts, generating ten headline options to test, summarizing interview notes, and drafting first versions of product descriptions. Weak uses include publishing unedited text, inventing statistics or quotes, and writing about topics where nobody on your team has real experience. Search engines reward helpful content with real expertise behind it, however it was produced.",
        ],
      },
      {
        heading: "Personalization across the customer journey",
        paragraphs: [
          "Personalization used to mean putting a first name in an email. Today, AI can adjust what each person sees based on what they have done: the pages they viewed, the products they compared, and the stage they are at in the buying process.",
          "For a service business, that might mean a follow-up email that mentions the exact service a visitor read about, a remarketing ad that answers the most common objection for that service, or a website form that asks only the questions that matter. The goal is relevance, not creepiness. Use data people have knowingly shared, and be transparent about it.",
        ],
      },
      {
        heading: "Faster reporting and better decisions",
        paragraphs: [
          "One of the most practical uses of AI is analysis. Tools can now scan campaign data, flag unusual changes, and explain in plain language what moved and why. That saves hours every month and helps small teams spot problems sooner.",
          "Use it to find the pages and ads that quietly drive leads, spot wasted spend such as search terms that never convert, and forecast how a budget change might play out. Always check the numbers against your source data before acting. AI summaries can sound confident and still be wrong.",
        ],
      },
      {
        heading: "Guardrails: privacy, accuracy and brand",
        paragraphs: [
          "AI tools make mistakes, and they handle your data in ways you need to understand. Set simple rules before your team starts using them:",
        ],
        list: [
          "Privacy: never paste confidential client data, passwords or personal customer details into tools you have not approved.",
          "Accuracy: have a person verify every fact, figure, quote and claim before anything is published.",
          "Disclosure: follow platform and legal rules about disclosing AI-generated or AI-altered content where they apply.",
          "Brand: keep a short style guide with your tone, words to avoid and proof points, and give it to every tool and every person.",
          "Ownership: decide who approves AI-assisted work and who is accountable for it.",
        ],
      },
      {
        heading: "What to do this quarter",
        paragraphs: [
          "Audit one channel where you're spending the most (paid search, Meta, or email) and identify one workflow AI can accelerate without sacrificing quality.",
          "Document baseline metrics before you change anything. AI-driven improvements only matter if you can prove lift in leads, CPA, or revenue, not just impressions.",
          "A simple plan for the next 90 days:",
        ],
        list: [
          "Weeks 1 to 2: pick one channel, record your current leads, cost per lead and conversion rate, and clean up your conversion tracking.",
          "Weeks 3 to 6: run one controlled test, such as AI-assisted ad variations or an AI-drafted email series, against your current version.",
          "Weeks 7 to 10: compare results to your baseline, keep what worked and drop what did not.",
          "Weeks 11 to 12: write down the process, then repeat on a second channel.",
        ],
      },
      {
        heading: "Choosing the right AI tools",
        paragraphs: [
          "The market is crowded, and new tools launch every week. Instead of collecting subscriptions, start from the job to be done and choose the simplest tool that does it well.",
          "Most small teams get the most value from tools already built into platforms they use: the AI features inside Google Ads, Meta, your email platform and your CRM. Add a general-purpose writing assistant for drafts and research, and one analytics assistant for reporting. Before paying for anything new, run a two-week trial on a real task and compare the time saved and the quality of the output against your current process. If you cannot measure a benefit, cancel it.",
        ],
      },
      {
        heading: "Common questions",
        paragraphs: [
          "Will AI replace marketers? It replaces tasks, not judgment. Drafting, formatting, reporting and testing are getting faster, while strategy, positioning, creativity and client relationships still need people.",
          "Is AI-written content bad for SEO? Search engines focus on whether content is helpful, accurate and created with real expertise, not on how it was drafted. Unedited, generic text performs poorly. Edited, original, well-researched content can perform well.",
          "How much does it cost to get started? Many useful features are included in tools you already pay for. A small team can begin with a general assistant subscription and the AI features in its ad and email platforms.",
          "How do I know whether it is working? Compare leads, cost per lead and revenue against the baseline you recorded before the change, over the same period and channel.",
        ],
      },
      {
        heading: "Final thoughts",
        paragraphs: [
          "AI will keep changing quickly, but the businesses that benefit most are not the ones chasing every new tool. They are the ones with clear goals, clean data and a habit of measuring results. If you would like help finding where AI can add real value to your marketing, book a free strategy call with our team.",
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
    readTime: "9 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/10 SEO Strategies.webp",
    author: "247 Digital Pro Team",
    updated: "2026-12-09",
    seoTitle: "10 SEO Strategies That Drive Organic Growth",
    seoDescription:
      "Ten SEO strategies that work: keywords, quality content, on-page SEO, speed, backlinks, local SEO, mobile, internal links, AEO and tracking.",
    imageAlt: "Person searching on Google with a laptop, illustrating search engine optimization",
    content: [
      {
        paragraphs: [
          "Search has changed, but the basics have not. Google and AI answer engines still reward websites that answer real questions clearly, load quickly, and earn trust from other sites and from customers. Tricks come and go, while these fundamentals compound month after month.",
          "Below are ten strategies that make up the foundation of a healthy SEO program. You do not need to do all ten at once. Start with the ones your website is weakest on, work down the list, and keep measuring as you go.",
        ],
      },
      {
        heading: "1. Target the Right Keywords",
        paragraphs: [
          "Research relevant keywords your ideal customers are searching for and focus on search intent.",
          "Keyword research decides whether everything else you do reaches anyone. The goal is not the biggest search volume. It is the right match between what your ideal customer types into Google and what your business actually sells.",
          "Start with your services and the problems you solve, then look at the words customers use, not the words you use internally. A homeowner searches for \"kitchen remodel cost\", not \"residential renovation solutions\". Google Search Console, autocomplete suggestions and the \"People also ask\" boxes all show real phrases and related questions.",
          "Then sort each keyword by search intent: informational (learning), commercial (comparing options), transactional (ready to buy) and local (a city name or \"near me\"). Match each one to the right page type, such as a guide, a service page or a location page, and give every page one main keyword so your own pages do not compete with each other.",
          "A simple way to prioritize your list:",
        ],
        list: [
          "Relevance: would this searcher be a good customer for you?",
          "Intent: does the phrase show they are ready to act?",
          "Difficulty: can your site realistically compete for it today?",
          "Volume: do enough people search it to make the effort worthwhile?",
        ],
      },
      {
        heading: "2. Create High-Quality Content",
        paragraphs: [
          "Publish valuable, informative, and engaging content that answers your audience's questions.",
          "Quality content does three things: it answers the question completely, it shows real experience, and it makes the next step obvious. Google's guidance on helpful content looks for experience, expertise, authoritativeness and trust, often shortened to E-E-A-T.",
          "Write for a person first. Use plain language, short paragraphs and clear subheadings. Add examples, photos of your real work, numbers from your own projects and the names of the people behind the advice. Generic articles that repeat what ten other sites already say rarely earn rankings.",
          "Keep your content current. Review your most important pages every few months, update prices, dates and screenshots, and remove anything out of date. A short, accurate page beats a long, padded one.",
          "Before you publish, check that the page:",
        ],
        list: [
          "Answers the main question in the first few paragraphs.",
          "Includes something only your business can offer, such as a case study, a process or original photos.",
          "Ends with a clear next step, such as a call, a form or a related guide.",
        ],
      },
      {
        heading: "3. Optimize On-Page SEO",
        paragraphs: [
          "Improve title tags, meta descriptions, headings, URLs, and image alt text.",
          "On-page SEO is how you tell search engines and visitors what each page is about. The main elements are simple, and most take only minutes to fix.",
          "Every page should have its own unique title and description. Missing or duplicated ones are among the most common issues found in site audits.",
        ],
        list: [
          "Title tag: put the main keyword near the front and keep it to about 50 to 60 characters so it is not cut off in results. Write it like a headline a person would want to click.",
          "Meta description: not a direct ranking factor, but it shapes whether people click. Write one clear, specific sentence of about 150 characters with a reason to visit.",
          "Headings: use one H1 that matches the page topic, then H2 and H3 headings that break the content into logical sections.",
          "URLs: keep them short, readable and descriptive, such as /services/seo/ rather than /page?id=482.",
          "Image alt text: describe what the image shows in a natural phrase. It helps accessibility and image search.",
        ],
      },
      {
        heading: "4. Improve Website Speed",
        paragraphs: [
          "Optimize images, reduce unnecessary scripts, and improve loading times for a better user experience.",
          "Speed affects both rankings and revenue, because slow pages lose visitors before they read a word. Google measures real-user experience with three Core Web Vitals: Largest Contentful Paint for loading (aim for 2.5 seconds or less), Interaction to Next Paint for responsiveness (200 milliseconds or less) and Cumulative Layout Shift for visual stability (0.1 or less).",
          "The biggest wins are usually the least glamorous. Compress and resize images, use modern formats such as WebP or AVIF, lazy-load images below the fold, remove plugins and scripts you no longer use, and serve your site from a fast host or a content delivery network (CDN).",
          "Test with Google PageSpeed Insights and the Core Web Vitals report in Search Console. Fix your slowest and most visited pages first, then retest after each change.",
        ],
      },
      {
        heading: "5. Build Quality Backlinks",
        paragraphs: [
          "Earn links from trusted, relevant websites to strengthen your domain authority.",
          "A backlink is a link from another website to yours. Search engines treat links from trusted, relevant sites as a vote of confidence, so one link from a respected industry site can be worth more than dozens from low-quality directories.",
          "Earn links by being worth linking to. Publish original data or a genuinely useful guide, share case studies, partner with suppliers and local organizations, get listed in trusted industry and chamber of commerce directories, contribute expert comments or articles to publications your customers read, and ask clients and partners who already mention you to include a link.",
          "Avoid shortcuts. Buying links or joining link exchange schemes breaks Google's spam policies and can lead to lower rankings. Slow and relevant beats fast and risky.",
        ],
      },
      {
        heading: "6. Focus on Local SEO",
        paragraphs: [
          "Optimize your Google Business Profile, collect customer reviews, and maintain consistent business information.",
          "If you serve customers in a specific area, local SEO is often the fastest route to new leads. Many local searches show a map pack of three businesses above the regular results, and your Google Business Profile is a major factor in whether you appear there.",
          "Reviews matter twice: they influence how you rank and they influence whether a person chooses you. A steady flow of recent, honest reviews is worth more than a burst of them once a year. Here is a local SEO checklist:",
        ],
        list: [
          "Claim and fully complete your Google Business Profile, with accurate categories, services, hours, photos and a description.",
          "Keep your business name, address and phone number identical on your website, directories and social profiles.",
          "Ask every happy customer for a review, and reply to all reviews, good and bad.",
          "Create a page for each service area you genuinely serve, with unique content rather than copied text.",
          "Add local business schema markup to your website so search engines can read your details.",
        ],
      },
      {
        heading: "7. Optimize for Mobile Devices",
        paragraphs: [
          "Ensure your website is responsive, easy to navigate, and user-friendly on smartphones.",
          "Google uses the mobile version of your website for indexing and ranking, known as mobile-first indexing, and most local and service searches happen on phones. If your site is hard to use on a small screen, it is hard to rank and hard to convert.",
          "A responsive design is the starting point. Then test the real experience on real phones: text should be readable without zooming, buttons large enough to tap with a thumb, menus easy to open and forms short. Avoid pop-ups that cover the content, because intrusive interstitials frustrate visitors and can hurt rankings.",
          "Make sure the same content, headings and structured data appear on the mobile version as on desktop, since the mobile version is the one Google reads first.",
        ],
      },
      {
        heading: "8. Use Internal Linking",
        paragraphs: [
          "Connect related pages and blog posts to help visitors and search engines discover your content.",
          "Internal links connect your pages to each other. They help visitors find related information, and they help search engines discover pages and understand how your content fits together.",
          "Build topic clusters: one strong pillar page on a broad subject, supported by detailed articles on related questions, each linking back to the pillar and to each other. Use descriptive anchor text such as \"local SEO checklist\" instead of \"click here\".",
          "Link from your most visited pages to your most important service pages, and make sure no valuable page is an orphan with no links pointing to it. Review your links whenever you publish something new, and fix any that are broken.",
        ],
      },
      {
        heading: "9. Optimize for AI Search (AEO)",
        paragraphs: [
          "Structure content with clear answers, FAQs, and authoritative information to improve visibility in AI-powered search results.",
          "More people now get answers from AI-powered search results and chat assistants. Answer engine optimization (AEO) is the practice of making your content easy for these systems to understand, trust and quote.",
          "The good news is that AEO and traditional SEO overlap heavily. Content that is accurate, well organized and trusted tends to perform well in both. These habits help:",
        ],
        list: [
          "Lead with the answer: give a clear, direct answer in the first one or two sentences under a question-style heading, then add detail.",
          "FAQs: add a section that mirrors the way your customers actually ask questions.",
          "Authority: name the author, include credentials and cite reliable sources.",
          "Structure: use short paragraphs, lists and tables that are easy to extract.",
          "Structured data: add schema markup so machines can read details about your business, services and articles.",
        ],
      },
      {
        heading: "10. Track, Analyze & Improve",
        paragraphs: [
          "Monitor organic traffic, keyword rankings, clicks, and conversions using Google Analytics 4 and Google Search Console.",
          "SEO is not a one-time project. Measure your results so you know what is working and where to invest next.",
          "Use two free tools together. Google Search Console shows how you appear in search: impressions, clicks, average position, the queries people use and any indexing or technical problems. Google Analytics 4 shows what visitors do after they arrive: which pages they view, how long they engage, and which actions turn into leads or sales, once you set them up as key events.",
          "Review your numbers every month. Look at which pages gained or lost traffic, which queries are close to page one, and which pages get clicks but few enquiries. Then improve the titles, content and links on those pages. Small, steady updates compound over time.",
        ],
      },
      {
        heading: "Where to Start",
        paragraphs: [
          "If ten strategies feels like a lot, begin with a simple 30-day plan. In week one, fix your page titles, descriptions and any obvious technical problems. In week two, claim and complete your Google Business Profile and set up Search Console and Analytics 4. In weeks three and four, improve one key service page and publish one genuinely helpful article, then link the two together.",
          "Then repeat, one improvement at a time. If you would like an expert review of where your website stands today, book a free strategy call with our team and we will point you to the biggest opportunities.",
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
    readTime: "5 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Why Your Business (1).webp",
    author: "247 Digital Pro Team",
    updated: "2026-12-09",
    seoTitle: "Why You Need Measurable Marketing Systems",
    seoDescription:
      "Disconnected tactics cost deals. Learn how to define your key metrics and connect your tools so every marketing effort ties to leads and revenue.",
    imageAlt: "Marketing team reviewing funnel, attribution and customer journey reports around a table",
    content: [
      {
        paragraphs: [
          "Posting on social, running ads, and publishing blog content without a connected system is activity, not growth. Measurable marketing ties every tactic to pipeline, revenue, and repeatable playbooks.",
          "When channels operate in silos, you can't tell which efforts drive qualified leads or which campaigns waste budget. Systems fix that.",
          "This article explains what a measurable marketing system looks like, how to set one up with tools you probably already have, and the monthly habits that turn the data into better decisions.",
        ],
      },
      {
        heading: "The real cost of disconnected tactics",
        paragraphs: [
          "Most small businesses do real marketing work. The problem is that the pieces do not talk to each other. The website form goes to one inbox, ads report in their own dashboard, social media lives in a third place, and nobody can say which of them produced last month's best customer.",
          "The result is predictable. Budget stays with the channels that are easiest to see rather than the ones that work. Leads get slow follow-up because nobody owns the handoff. Good campaigns get cut and weak ones continue, because opinions fill the gap where data should be.",
        ],
      },
      {
        heading: "Define your north-star metrics",
        paragraphs: [
          "Pick a small set: qualified leads, cost per acquisition, conversion rate by stage, and revenue influenced. Vanity metrics like impressions and followers only matter if they correlate with these outcomes.",
          "Write each metric down with a clear definition, because teams often disagree without realizing it. A good starting set looks like this:",
        ],
        list: [
          "Qualified leads: enquiries that fit your ideal customer and budget, not every form fill.",
          "Cost per acquisition (CPA): total marketing spend divided by new customers won in the same period.",
          "Conversion rate by stage: the share of people who move from visitor to lead, lead to opportunity, and opportunity to customer.",
          "Revenue influenced: the value of deals where marketing played a part, even if it was not the last click.",
        ],
      },
      {
        heading: "Connect tools end to end",
        paragraphs: [
          "Website forms, ad platforms, CRM, and analytics should share UTM discipline and conversion events. A lead should be traceable from first click to closed deal.",
          "The basic setup is not complicated:",
        ],
        list: [
          "UTM parameters: tag every ad, email and social link with source, medium and campaign names, and keep a shared naming guide so they stay consistent.",
          "Conversion events: set up form submissions, phone calls and booked meetings as key events in Google Analytics 4 and your ad platforms.",
          "CRM capture: store the original source of every lead in your CRM, so it is still there when the deal closes months later.",
          "Call tracking: if phone calls matter to your business, use call tracking so they are not invisible.",
          "Offline results: feed closed deals and revenue back into the CRM, and where possible into your ad platforms, so they optimize for real customers.",
        ],
      },
      {
        heading: "Build a monthly review rhythm",
        paragraphs: [
          "Monthly reviews should answer: what worked, what didn't, and what we're changing next, backed by data, not opinions.",
          "Keep the meeting short and the report to one page. Show spend, leads, cost per lead, conversion rate and revenue by channel, with a note on the three biggest movements and the likely reason for each. End with a list of decisions: what to stop, what to start and what to test. Assign an owner and a date to each.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Even good teams trip over the same problems:",
        ],
        list: [
          "Tracking too much: dozens of metrics hide the three that matter.",
          "Trusting one platform: each ad platform credits itself, so compare it with your analytics and CRM.",
          "Ignoring lead quality: a cheap lead that never buys is expensive.",
          "No ownership: if nobody is responsible for the numbers, nobody improves them.",
          "Changing too much at once: change one thing at a time so you know what caused the result.",
        ],
      },
      {
        heading: "A simple example of a connected system",
        paragraphs: [
          "Imagine a home services company that runs search ads, posts on social media and sends a monthly email. Without a system, each reports its own success and the owner guesses.",
          "With a connected setup, every ad and email link carries UTM tags, every form submission and phone call is recorded as a conversion, and each lead lands in the CRM with its original source. When a job closes, the revenue is attached to that source. At the end of the month the owner can see that search ads brought the most leads, that a smaller email campaign produced the highest-value jobs, and that one social campaign generated plenty of enquiries but almost no customers. Budget moves toward what pays back, and the weakest campaign gets fixed or stopped.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "You do not need new software to begin. This month, write down your four core metrics, tag your links consistently, confirm that every form and call is tracked, and schedule a 30-minute review for the end of the month. Once that rhythm is working, add more detail.",
          "If you would like help connecting your website, ads, CRM and reporting, book a free strategy call with our team and we will map out what to fix first.",
        ],
      },
      {
        heading: "Common questions",
        paragraphs: [
          "Do I need an expensive tool? No. Google Analytics 4, Google Search Console, a basic CRM and a shared spreadsheet are enough to start. Add tools when you hit a clear limit.",
          "How long until the data is useful? Expect a few weeks to collect enough activity to see patterns, and a few months to link marketing to closed deals if your sales cycle is long.",
          "What is the difference between attribution and tracking? Tracking records what happened, such as a click or a form submission. Attribution decides how much credit each touchpoint deserves.",
          "Who should own the numbers? One named person, even in a small team. Shared ownership usually means nobody checks.",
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
    updated: "2026-12-09",
    seoTitle: "Social Media ROI: Metrics That Matter",
    seoDescription:
      "Likes don't pay the bills. Learn which social media metrics prove ROI: engagement quality, conversion paths and proper attribution.",
    imageAlt: "Hand holding a phone that shows a social media engagement dashboard with likes, comments and shares",
    content: [
      {
        paragraphs: [
          "Social platforms optimize for time on site, not your revenue. To prove ROI, you need metrics tied to business outcomes: clicks to site, form fills, booked calls, and assisted conversions.",
          "That does not mean engagement is unimportant. It means engagement is a clue, not the goal. This article shows which social media metrics are worth tracking, how to connect them to leads and revenue, and how to report results in a way that decision makers trust.",
        ],
      },
      {
        heading: "Start with a business goal",
        paragraphs: [
          "Every useful social media report begins with a goal that matters to the business, such as more qualified leads, more booked consultations or more repeat customers. Pick one primary goal per channel, then choose the metrics that show progress toward it.",
          "A brand awareness goal points to reach and profile visits. A lead generation goal points to link clicks, form fills and cost per lead. A retention goal points to comments, replies and repeat purchases. Mixing the goals together is how reports end up full of numbers and short of answers.",
        ],
      },
      {
        heading: "Engagement quality over volume",
        paragraphs: [
          "Save rate, shares, profile visits, and link clicks matter more than raw likes. Content that drives action signals platform algorithms to show you to more of the right people.",
          "A quick way to judge a post is to ask how much effort the audience put in. A like takes a second. A save means someone wants to come back to it. A share puts your name in front of their network. A comment with a real question is a buying signal. A link click is the start of a visit to your site. Rank your metrics by effort and focus on the top of that list.",
        ],
      },
      {
        heading: "Track the full journey from reach to revenue",
        paragraphs: [
          "Think of social media results as a funnel and measure each step:",
        ],
        list: [
          "Reach and impressions: how many people saw your content. Useful for awareness, but only the starting point.",
          "Engagement: saves, shares, comments and profile visits that show real interest.",
          "Clicks: link clicks and sessions from social to your website, measured in your analytics.",
          "Leads: form fills, calls and booked meetings that started on social.",
          "Revenue: customers and sales you can trace back to social, directly or as an assist.",
        ],
      },
      {
        heading: "Attribute conversions properly",
        paragraphs: [
          "Use UTM parameters on every bio link and ad. Compare last-click vs. assisted conversions in GA4 so social gets credit when it influences a journey that closes elsewhere.",
          "This matters because many people discover a business on social, then search for the name later and convert from Google. If you only look at last-click results, social looks weaker than it is. Add a short question to your forms, such as how did you hear about us, to catch the influence that tracking misses.",
        ],
      },
      {
        heading: "How to calculate social media ROI",
        paragraphs: [
          "The basic formula is simple: ROI equals revenue from social minus the cost of social, divided by the cost of social, then multiplied by 100 to get a percentage.",
          "As an illustration, if you spend $2,000 in a month on ad spend, tools and staff time, and the leads from social turn into $6,000 of new business, your ROI is ($6,000 minus $2,000) divided by $2,000, which is 200 percent. Cost per acquisition is $2,000 divided by the number of customers won.",
          "Be honest about costs. Include creative production, software and the time your team spends, not just ad spend. Sales cycles can be long, so look at results over a few months rather than a single week.",
        ],
      },
      {
        heading: "Report monthly in one slide",
        paragraphs: [
          "Report monthly: spend, reach, site sessions, leads, and CPA, in one slide stakeholders can understand.",
          "Add two short notes under the numbers: what worked best this month and what you will change next month. Keep the same layout every time so trends are easy to see, and compare each month to the previous one and to the same month last year when you have that data.",
        ],
      },
      {
        heading: "Match metrics to each platform",
        paragraphs: [
          "Each platform behaves differently, so the metrics that matter change too. Do not hold every channel to the same yardstick.",
          "LinkedIn is usually strongest for lead generation in business services, so watch profile visits, link clicks, connection requests and messages from ideal customers. Instagram and TikTok are strong for discovery and brand, so track reach, saves, shares and follower growth among the right audience. Facebook is useful for local communities, events and reviews, so watch messages, local reach and recommendations. YouTube builds trust through longer content, so look at watch time, returning viewers and clicks from the description. Whatever the platform, connect at least one metric to a website visit or enquiry.",
        ],
      },
      {
        heading: "Mistakes to avoid",
        paragraphs: [
          "A few habits make social media results harder to trust:",
        ],
        list: [
          "Chasing follower counts: a smaller audience that buys beats a large one that does not.",
          "Untagged links: without UTM parameters, social traffic is hidden inside direct or referral traffic.",
          "Reporting every number: choose a handful of metrics tied to your goal.",
          "Judging after one post: look at patterns across a month or more.",
          "Ignoring lead quality: check whether social leads become customers, not only how many arrive.",
        ],
      },
      {
        heading: "Common questions",
        paragraphs: [
          "What is a good engagement rate? It depends on the platform, industry and audience size, so compare against your own past results rather than a generic number.",
          "Should I pay for social ads? Paid social can work well when you have a clear offer and tracking in place. Start small, test a few audiences and creative ideas, and scale what delivers leads at an acceptable cost.",
          "How often should I post? Post as often as you can maintain with quality. A steady rhythm of useful content beats bursts followed by silence.",
          "How long does it take to see ROI? Paid campaigns can show results within weeks. Organic social usually takes a few months to build momentum, so judge it over a longer period.",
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
    readTime: "5 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Content Marketing Playbook (1).webp",
    author: "247 Digital Pro Team",
    updated: "2026-12-09",
    seoTitle: "Content Marketing for Service Businesses",
    seoDescription:
      "A practical content marketing playbook for service businesses: map content to the buyer journey and turn proof into case studies and assets.",
    imageAlt: "Woman planning a content strategy and calendar with sticky notes while drafting a blog post",
    content: [
      {
        paragraphs: [
          "Service businesses win content marketing when they answer buyer questions at every stage, and prove outcomes with real examples. Generic industry news rarely converts; specific, helpful content does.",
          "Unlike a product company, a service business sells trust before anything else. People hire the provider they believe understands their problem and has solved it before. Content is how you build that belief at scale, before the first phone call.",
          "This playbook walks through a practical framework you can follow with a small team: start with customer questions, map content to the buyer journey, turn your best work into proof, and measure what matters.",
        ],
      },
      {
        heading: "Start with your customers' questions",
        paragraphs: [
          "The best content ideas are already in your inbox and on your sales calls. Write down the questions prospects ask before they hire you, the objections that slow decisions, and the mistakes you see people make before they come to you.",
          "Then check search tools to see how people phrase those questions online. Google's autocomplete, the People also ask box and Search Console all show real language. A single honest answer to a question your customers actually ask will outperform ten generic articles about your industry.",
        ],
      },
      {
        heading: "Map content to the buyer journey",
        paragraphs: [
          "Awareness: problem-focused articles and short videos. Consideration: comparisons, process explainers, and FAQs. Decision: case studies, testimonials, and clear service pages with CTAs.",
          "Each piece should have one job and one next step: read another article, book a call, or request a quote.",
          "Most service businesses publish too much awareness content and too little decision content. If you only have time for a few pieces, start at the bottom of the journey with service pages, case studies and FAQs, because those are read by people ready to buy.",
        ],
      },
      {
        heading: "Content formats that work for service businesses",
        paragraphs: [
          "You do not need to be everywhere. Choose a few formats you can keep up with:",
        ],
        list: [
          "Service pages: one clear page per service, explaining who it is for, how it works, what it costs or how pricing works, and what happens next.",
          "Case studies: the strongest proof you have, covered in the next section.",
          "How-to guides and checklists: practical help that shows your expertise and earns search traffic.",
          "FAQ pages: direct answers to the questions buyers ask before they call.",
          "Short videos: a founder explaining a common mistake, a team walkthrough or a project tour.",
          "Email: a monthly note with one useful idea keeps past leads warm.",
        ],
      },
      {
        heading: "Repurpose proof into assets",
        paragraphs: [
          "Turn client wins into case studies, pull quotes into social snippets, and extract data points for landing pages. One delivered project can fuel a month of content if you plan reuse upfront.",
          "For example, a single case study can become a page on your site, a short LinkedIn post about the result, a quote graphic from the client, an email to your list, a section on a relevant service page, and an answer in your FAQ. Ask clients for permission and a quote at the end of every project, while the result is fresh.",
        ],
      },
      {
        heading: "Write case studies that sell",
        paragraphs: [
          "A case study is a story with a measurable ending. A simple structure keeps it focused:",
        ],
        list: [
          "The situation: who the client is and what was not working.",
          "The challenge: what made it hard, in the client's own words where possible.",
          "The approach: what you did and why, in plain language.",
          "The result: specific numbers, such as more leads, faster turnaround or lower costs.",
          "The next step: a short invitation for readers with a similar problem to get in touch.",
        ],
      },
      {
        heading: "Plan a simple publishing rhythm",
        paragraphs: [
          "Consistency beats volume. A realistic schedule for a small team is one strong article or case study per month, one short video or social series per week, and one email per month, all drawn from the same topic.",
          "Keep a running list of ideas, assign each to a stage of the buyer journey, and plan a quarter at a time. Refresh your best performing pages twice a year with new examples, updated numbers and better internal links.",
        ],
      },
      {
        heading: "Make your content easy to find",
        paragraphs: [
          "Great content only helps if the right people can find it. Build a few simple habits into every piece you publish.",
          "Choose one main topic per page and use the words customers use in the title, headings and first paragraph. Link each new article to the related service page, and link your service pages back to helpful guides. Add a clear call to action at the end, and make sure the page loads quickly on a phone. For local services, mention the areas you serve and keep your Google Business Profile up to date with links to your best pages. Over time, these small steps compound into steady, qualified traffic.",
        ],
      },
      {
        heading: "Measure what matters",
        paragraphs: [
          "Judge content by business results, not just traffic. Track organic visits to your service pages, enquiries that came from content, which articles people read before they contacted you, and how many of those leads became customers. Ask new clients what they read or watched before reaching out.",
          "If a piece gets traffic but no enquiries, improve its next step. If it gets enquiries but little traffic, find ways to promote it. Either way, the data tells you what to make more of.",
        ],
      },
      {
        heading: "Common questions",
        paragraphs: [
          "How long before content marketing works? Expect to see early signs in two to three months and meaningful lead growth in six to twelve, depending on competition and consistency.",
          "How much content do I need? Start with your core service pages, three to five case studies and a handful of articles answering your most common questions. Add to it steadily.",
          "Should I write everything myself? You know your business best, so the ideas and examples should come from you or your team. A writer or editor can help shape them into clear, polished pieces.",
          "What if I do not have case studies yet? Start with short project summaries, client quotes, before and after photos or a simple explanation of your process. Collect more detail as projects finish.",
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
    readTime: "5 min read",
    gradient: BLOG_CARD_GRADIENT,
    image: "/images/blog/Web Performance Core (1).webp",
    author: "247 Digital Pro Team",
    updated: "2026-12-09",
    seoTitle: "Core Web Vitals Explained: LCP, INP, CLS",
    seoDescription:
      "LCP, INP and CLS explained in plain English, with practical fixes to speed up your site and improve rankings, conversions and user experience.",
    imageAlt: "Dark monitor showing website performance metrics and code",
    content: [
      {
        paragraphs: [
          "Core Web Vitals are Google's user-experience metrics: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). They affect rankings and, more importantly, whether visitors stay and convert.",
          "The names sound technical, but each one answers a simple question a visitor has: how fast does the page appear, how quickly does it respond when I tap, and does it stay still while I read? This guide explains all three in plain English and shows the fixes that usually make the biggest difference.",
        ],
      },
      {
        heading: "What Google measures and what counts as good",
        paragraphs: [
          "Google considers a page good when at least 75 percent of real visits meet the target for each metric. The targets are:",
        ],
        list: [
          "LCP: 2.5 seconds or less. This is how long the main content, usually a hero image or large heading, takes to appear.",
          "INP: 200 milliseconds or less. This is how quickly the page reacts after someone taps, clicks or types.",
          "CLS: 0.1 or less. This is a score for how much the layout shifts unexpectedly while the page loads.",
        ],
      },
      {
        heading: "LCP: load the main content fast",
        paragraphs: [
          "Optimize hero images (WebP/AVIF, proper sizing), preload critical fonts, and reduce server response time. LCP should hit under 2.5 seconds on mobile for a good score.",
          "Work through the common causes in this order:",
        ],
        list: [
          "Slow server: use good hosting or a content delivery network (CDN) and cache pages where you can.",
          "Heavy hero image: resize it to the size it is actually shown, compress it and use a modern format.",
          "Lazy loading mistakes: never lazy-load the main image at the top of the page, since that delays it.",
          "Render-blocking files: defer scripts and styles that are not needed for the first screen.",
          "Slow fonts: preload the fonts you use above the fold and avoid loading many weights.",
        ],
      },
      {
        heading: "INP: keep interactions responsive",
        paragraphs: [
          "Break up long JavaScript tasks, defer non-critical scripts, and audit third-party widgets that block the main thread. Users notice lag on forms and menus before Google flags it.",
          "INP replaced the older First Input Delay metric in 2024 and is stricter, because it looks at every interaction during a visit rather than only the first. The usual culprits are chat widgets, tracking tags, sliders and heavy page builders. Remove what you do not use, load the rest after the page is usable, and test on a mid-range phone, not only on a fast laptop.",
        ],
      },
      {
        heading: "CLS: stop layout jumping",
        paragraphs: [
          "Set width and height on images and embeds, reserve space for ads and banners, and avoid injecting content above existing UI after load. Stable layouts feel professional and reduce bounce.",
          "Also watch for late-loading fonts that change the size of text, cookie banners that push content down, and sticky bars that appear after a delay. A simple test is to load the page on a slow connection and watch whether anything moves while you are trying to read or tap.",
        ],
      },
      {
        heading: "How to test your site",
        paragraphs: [
          "Use more than one tool, because they show different views:",
        ],
        list: [
          "PageSpeed Insights: shows real-user data from Chrome where available, plus a lab test with specific suggestions.",
          "Search Console: the Core Web Vitals report groups your URLs into good, needs improvement and poor.",
          "Chrome DevTools: lets you record a page load and see what slows it down.",
          "Real devices: check the site on an ordinary phone over a normal mobile connection.",
        ],
      },
      {
        heading: "Why speed affects your business",
        paragraphs: [
          "A fast, stable site is good for search, but the bigger reason to care is people. Visitors on phones leave quickly when a page is slow or jumpy, and every lost visitor is a lost enquiry or sale.",
          "Core Web Vitals are one signal among many in Google's ranking systems, so improving them will not rescue thin content or a weak offer. They do tend to matter most when your page is competing with similar pages on relevance and quality, and they almost always improve conversions, because pages that feel fast and steady feel trustworthy. Treat performance as part of the customer experience, not only an SEO task.",
        ],
      },
      {
        heading: "Fixes by platform",
        paragraphs: [
          "The right approach depends on how your site is built:",
        ],
        list: [
          "WordPress: use a lightweight theme, limit plugins, compress images automatically and add caching.",
          "Shopify and other builders: compress product images, remove unused apps and keep themes up to date.",
          "Custom or React sites: split code so each page loads only what it needs, optimize images and reduce third-party scripts.",
          "Any platform: use a CDN, serve modern image formats and set explicit sizes for images and embeds.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Begin with your most visited pages, usually the homepage and your top service pages. Run PageSpeed Insights, fix the largest image first, remove unused scripts and plugins, then add dimensions to images and embeds. Retest after each change and check Search Console again in a few weeks, since real-user data takes time to update.",
          "If your site is slow and you are not sure why, book a free strategy call with our team and we will help you find the biggest wins.",
        ],
      },
      {
        heading: "Common questions",
        paragraphs: [
          "Why is my lab score different from the real-user data? Lab tests simulate one device and connection, while real-user data reflects everyone who actually visits. Use the real-user data to judge where you stand and the lab test to find causes.",
          "Do I need a perfect score of 100? No. Aim to pass all three Core Web Vitals for real visitors. Chasing a perfect lab score can waste time.",
          "How long until Search Console shows improvements? Real-user data is collected over about 28 days, so allow a few weeks after fixes go live.",
          "Does hosting matter? Yes. Slow servers delay everything else, so quality hosting and a CDN are often the easiest early wins.",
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
