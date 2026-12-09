export const jobflowVideo = {
  id: "Ne1RWksbr3c",
  title:
    "Never Lose Another Lead: How JobFlow Manages Leads From First Contact to Quote",
  watchUrl: "https://www.youtube.com/watch?v=Ne1RWksbr3c",
  channelUrl: "https://www.youtube.com/@247digitalpro",
} as const;

export interface JobFlowProblem {
  title: string;
  description: string;
  icon: string;
}

export const jobflowProblems: JobFlowProblem[] = [
  {
    title: "Too many subscriptions",
    description:
      "Businesses pay monthly fees for multiple software platforms to manage different functions.",
    icon: "credit-card",
  },
  {
    title: "Paying for unused features",
    description:
      "Expensive CRM systems often include bundled features that businesses don't need or use, yet they continue paying for them.",
    icon: "layers",
  },
  {
    title: "Disconnected systems",
    description:
      "Information is scattered across different platforms, spreadsheets, and emails, making it difficult to manage the entire customer journey.",
    icon: "unplug",
  },
  {
    title: "Inefficient workflows",
    description:
      "Employees spend valuable time entering the same information multiple times, switching between systems, and manually following up.",
    icon: "repeat",
  },
  {
    title: "Limited flexibility",
    description:
      "Generic software forces businesses to adapt their processes to the platform instead of allowing the platform to adapt to their business.",
    icon: "puzzle",
  },
  {
    title: "Lack of visibility",
    description:
      "Owners and managers struggle to see the complete picture, from the first customer inquiry to the final completed job.",
    icon: "eye-off",
  },
];

export interface JobFlowModule {
  title: string;
  description: string;
  icon: string;
}

export const jobflowModules: JobFlowModule[] = [
  {
    title: "Lead management and automated customer follow-ups",
    description:
      "Capture every inquiry in one place and let automated follow-ups keep leads warm, so no opportunity slips through the cracks.",
    icon: "target",
  },
  {
    title: "Customer communication and task tracking",
    description:
      "Keep conversations and to-dos tied to the customer, so your team always knows what happens next and who owns it.",
    icon: "messages",
  },
  {
    title: "Pricing and quote management",
    description:
      "Build accurate quotes from your own pricing and keep every quote connected to the customer and the job.",
    icon: "calculator",
  },
  {
    title: "Sales orders and invoicing",
    description:
      "Turn approved quotes into sales orders and invoices without typing the same details again.",
    icon: "receipt",
  },
  {
    title: "Production and job tracking",
    description:
      "See every active job, its current stage, and what is next, from the first measurement to the finished install.",
    icon: "clipboard",
  },
];

export interface JobFlowStage {
  id: "lead" | "follow-up" | "quote" | "order" | "production" | "invoice";
  label: string;
  title: string;
  description: string;
  points: string[];
  icon: string;
}

export const jobflowStages: JobFlowStage[] = [
  {
    id: "lead",
    label: "Lead",
    title: "Capture every inquiry",
    description:
      "Every new inquiry lands in one place with the customer's details, so nothing gets lost between inboxes, spreadsheets, and sticky notes.",
    points: [
      "One home for every new lead",
      "Customer details captured once",
      "Know who is new, who is waiting, and who needs a reply",
    ],
    icon: "target",
  },
  {
    id: "follow-up",
    label: "Follow-up",
    title: "Follow up automatically",
    description:
      "Automated customer follow-ups keep leads warm, while conversations and tasks stay attached to the customer.",
    points: [
      "Automated customer follow-ups",
      "Communication history in one place",
      "Tasks assigned, tracked, and never forgotten",
    ],
    icon: "messages",
  },
  {
    id: "quote",
    label: "Quote",
    title: "Price and quote with confidence",
    description:
      "Build quotes from your own pricing and keep every quote tied to the customer, so the next step is always clear.",
    points: [
      "Pricing and quote management",
      "Quotes linked to the customer record",
      "Approved quotes move forward without re-entry",
    ],
    icon: "calculator",
  },
  {
    id: "order",
    label: "Sales order",
    title: "Turn approvals into sales orders",
    description:
      "When a customer says yes, the quote becomes a sales order with the details already filled in.",
    points: [
      "Sales orders created from approved quotes",
      "Details carried over, never re-keyed",
      "One record from first inquiry to order",
    ],
    icon: "file-check",
  },
  {
    id: "production",
    label: "Production",
    title: "Track every job through production",
    description:
      "See every active job and its current stage in one live view, so you know what is in progress, what is waiting, and what is next.",
    points: [
      "Live view of every active job",
      "Each job's current stage at a glance",
      "Spot bottlenecks before they become delays",
    ],
    icon: "clipboard",
  },
  {
    id: "invoice",
    label: "Invoice",
    title: "Invoice and close out the job",
    description:
      "Invoice from the same record you have been working in all along, and see how each completed job performed.",
    points: [
      "Sales orders and invoicing in one flow",
      "Payment status in one place",
      "A clear picture from first inquiry to final job",
    ],
    icon: "receipt",
  },
];

export const jobflowPromises = [
  "One system instead of many",
  "No paying for unused features",
  "Adapts to your workflow",
  "Visibility from inquiry to invoice",
] as const;
