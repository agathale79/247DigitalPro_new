import {
  ArrowRight,
  Bell,
  Check,
  ListChecks,
  Mail,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { JobFlowStage } from "@/data/jobflow-landing";

/*
 * Illustrative JobFlow screens. Everything shown here is fictional sample data,
 * never real customer or client information.
 */

function MockWindow({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-white shadow-[0_20px_60px_rgba(30,90,152,0.14)]",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 bg-deep-navy px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-mid-mint" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-mint/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary-light" />
        <span className="ml-3 truncate text-xs font-medium text-white/70">
          {title}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      <p className="border-t border-border bg-surface px-4 py-2 text-[11px] text-slate">
        Sample data for illustration
      </p>
    </div>
  );
}

type Tone = "mint" | "blue" | "amber" | "slate";

const toneClasses: Record<Tone, string> = {
  mint: "bg-brand-mint text-deep-mint",
  blue: "bg-pale-blue text-primary",
  amber: "bg-amber-100 text-amber-800",
  slate: "bg-surface text-slate",
};

function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
        toneClasses[tone],
      )}
    >
      {children}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

/* ---------- Lead ---------- */

const leads: {
  name: string;
  note: string;
  source: string;
  status: string;
  tone: Tone;
  when: string;
}[] = [
  {
    name: "Harbor View Café",
    note: "Patio project",
    source: "Website form",
    status: "New",
    tone: "mint",
    when: "Just now",
  },
  {
    name: "Oak Street Residence",
    note: "Renovation estimate",
    source: "Referral",
    status: "Follow-up due",
    tone: "amber",
    when: "2 days ago",
  },
  {
    name: "Northside Dental",
    note: "Storefront signage",
    source: "Phone call",
    status: "Contacted",
    tone: "blue",
    when: "Yesterday",
  },
  {
    name: "Riverside Apartments",
    note: "Common-area upgrade",
    source: "Email",
    status: "Waiting",
    tone: "slate",
    when: "4 days ago",
  },
];

function LeadMock() {
  return (
    <MockWindow title="JobFlow · Leads">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-heading text-sm font-bold text-ink">New inquiries</p>
        <Badge tone="mint">12 open</Badge>
      </div>
      <ul className="divide-y divide-border">
        {leads.map((lead) => (
          <li key={lead.name} className="flex items-center gap-3 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pale-blue text-xs font-bold text-primary">
              {initials(lead.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">
                {lead.name}
              </p>
              <p className="truncate text-xs text-slate">
                {lead.note} · {lead.source}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <Badge tone={lead.tone}>{lead.status}</Badge>
              <span className="text-[11px] text-slate">{lead.when}</span>
            </div>
          </li>
        ))}
      </ul>
    </MockWindow>
  );
}

/* ---------- Follow-up ---------- */

const followUps = [
  {
    icon: Mail,
    title: "Welcome email sent automatically",
    meta: "Day 0",
    done: true,
  },
  {
    icon: Bell,
    title: "Follow-up reminder created for Sam",
    meta: "Day 2",
    done: true,
  },
  {
    icon: MessageSquare,
    title: "Customer replied and asked for a site visit",
    meta: "Day 3",
    done: true,
  },
  {
    icon: ListChecks,
    title: "Task: confirm measurements",
    meta: "Due Friday · Sam",
    done: false,
  },
];

function FollowUpMock() {
  return (
    <MockWindow title="JobFlow · Harbor View Café">
      <p className="mb-4 font-heading text-sm font-bold text-ink">
        Conversation and tasks
      </p>
      <ol className="relative space-y-4">
        <span
          className="absolute bottom-3 left-[17px] top-3 w-px bg-border"
          aria-hidden
        />
        {followUps.map((step) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="relative flex items-start gap-3">
              <span
                className={cn(
                  "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                  step.done
                    ? "bg-brand-mint text-deep-mint"
                    : "border border-dashed border-primary bg-white text-primary",
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="pt-1">
                <p className="text-sm font-semibold text-ink">{step.title}</p>
                <p className="text-xs text-slate">{step.meta}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </MockWindow>
  );
}

/* ---------- Quote ---------- */

const quoteLines = [
  { label: "Materials", value: "$2,400" },
  { label: "Labor", value: "$1,150" },
  { label: "Installation", value: "$600" },
];

function QuoteMock() {
  const steps = ["Draft", "Sent", "Approved"];
  return (
    <MockWindow title="JobFlow · Quote Q-2041">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-sm font-bold text-ink">
            Quote Q-2041
          </p>
          <p className="text-xs text-slate">Harbor View Café · Patio project</p>
        </div>
        <Badge tone="blue">Sent</Badge>
      </div>

      <div className="mb-4 flex items-center gap-2">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <span
              className={cn(
                "flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                i < 2 ? "bg-primary text-white" : "bg-surface text-slate",
              )}
            >
              {i < 1 && <Check className="h-3 w-3" />}
              {step}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight className="h-3 w-3 text-slate" />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border">
        {quoteLines.map((line) => (
          <div
            key={line.label}
            className="flex items-center justify-between border-b border-border px-4 py-2.5 text-sm"
          >
            <span className="text-slate">{line.label}</span>
            <span className="font-semibold text-ink">{line.value}</span>
          </div>
        ))}
        <div className="flex items-center justify-between bg-surface px-4 py-3">
          <span className="text-sm font-semibold text-ink">Total</span>
          <span className="font-heading text-lg font-bold text-primary">
            $4,150
          </span>
        </div>
      </div>
    </MockWindow>
  );
}

/* ---------- Sales order ---------- */

function OrderMock() {
  const fields = [
    { label: "Customer", value: "Harbor View Café" },
    { label: "Order value", value: "$4,150" },
    { label: "Due date", value: "Oct 24" },
    { label: "Source", value: "Quote Q-2041" },
  ];
  return (
    <MockWindow title="JobFlow · Sales Orders">
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1.3fr]">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-slate">Quote Q-2041</p>
          <p className="mt-1 font-heading text-lg font-bold text-ink">$4,150</p>
          <span className="mt-2 inline-flex">
            <Badge tone="mint">Approved</Badge>
          </span>
        </div>

        <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
          <ArrowRight className="h-4 w-4 rotate-90 sm:rotate-0" />
        </span>

        <div className="rounded-xl border border-primary/30 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-heading text-sm font-bold text-ink">SO-1042</p>
            <Badge tone="blue">Created</Badge>
          </div>
          <dl className="space-y-1.5">
            {fields.map((f) => (
              <div key={f.label} className="flex justify-between gap-3 text-xs">
                <dt className="text-slate">{f.label}</dt>
                <dd className="font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-slate">
        <Check className="h-3.5 w-3.5 text-deep-mint" />
        Details carried over from the quote, nothing re-entered
      </p>
    </MockWindow>
  );
}

/* ---------- Production ---------- */

const productionJobs = [
  {
    no: "#1042",
    name: "Harbor View Café",
    stage: 4,
    next: "Fabricate",
    total: "$4,150",
  },
  {
    no: "#1038",
    name: "Oak Street Residence",
    stage: 8,
    next: "Install",
    total: "$6,820",
  },
  {
    no: "#1031",
    name: "Northside Dental",
    stage: 2,
    next: "Order materials",
    total: "$2,975",
  },
];

function StageDots({ current, total = 10 }: { current: number; total?: number }) {
  return (
    <div className="flex items-center gap-1" aria-hidden>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-2 w-2 rounded-full",
            i < current
              ? "bg-primary"
              : i === current
                ? "bg-deep-mint ring-2 ring-brand-mint"
                : "bg-cloud",
          )}
        />
      ))}
    </div>
  );
}

function ProductionMock() {
  const chips = [
    ["Measure", 4],
    ["Design", 2],
    ["Fabricate", 6],
    ["Install", 3],
  ] as const;
  return (
    <MockWindow title="JobFlow · Active Jobs">
      <div className="mb-4 flex flex-wrap gap-2">
        {chips.map(([label, count]) => (
          <span
            key={label}
            className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink"
          >
            {label}{" "}
            <span className="ml-1 rounded-full bg-white px-1.5 text-slate">
              {count}
            </span>
          </span>
        ))}
      </div>
      <ul className="divide-y divide-border rounded-xl border border-border">
        {productionJobs.map((job) => (
          <li
            key={job.no}
            className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:grid-cols-[1.2fr_auto_auto]"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                <span className="mr-2 font-mono text-xs text-slate">
                  {job.no}
                </span>
                {job.name}
              </p>
              <p className="text-xs text-slate">Next: {job.next}</p>
            </div>
            <p className="text-right text-sm font-semibold text-ink sm:order-3">
              {job.total}
            </p>
            <div className="col-span-2 sm:col-span-1">
              <StageDots current={job.stage} />
            </div>
          </li>
        ))}
      </ul>
    </MockWindow>
  );
}

/* ---------- Invoice ---------- */

function InvoiceMock() {
  const bars = [
    { label: "Revenue", value: "$4,150", width: "100%", color: "bg-primary" },
    { label: "Materials", value: "$1,380", width: "33%", color: "bg-pale-blue" },
    { label: "Labor", value: "$980", width: "24%", color: "bg-mid-mint" },
    { label: "Profit", value: "$1,790", width: "43%", color: "bg-deep-mint" },
  ];
  return (
    <MockWindow title="JobFlow · Invoice INV-3310">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-sm font-bold text-ink">
            Invoice INV-3310
          </p>
          <p className="text-xs text-slate">From sales order SO-1042</p>
        </div>
        <Badge tone="mint">Paid</Badge>
      </div>
      <div className="space-y-3">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-slate">{bar.label}</span>
              <span className="font-semibold text-ink">{bar.value}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-surface">
              <div
                className={cn("h-full rounded-full", bar.color)}
                style={{ width: bar.width }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate">
        Job margin: <span className="font-semibold text-deep-mint">43%</span>
      </p>
    </MockWindow>
  );
}

/* ---------- Public API ---------- */

export function StageMockup({ id }: { id: JobFlowStage["id"] }) {
  switch (id) {
    case "lead":
      return <LeadMock />;
    case "follow-up":
      return <FollowUpMock />;
    case "quote":
      return <QuoteMock />;
    case "order":
      return <OrderMock />;
    case "production":
      return <ProductionMock />;
    case "invoice":
      return <InvoiceMock />;
  }
}
