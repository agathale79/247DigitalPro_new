"use client";

import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  CalendarDays,
  CheckSquare,
  ClipboardCheck,
  Contact,
  Filter,
  Flag,
  LayoutGrid,
  LineChart,
  Mail,
  PhoneCall,
  Settings,
  Tag,
} from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * A laptop showing a JobFlow "Dashboards > Sales pipeline" view. Everything on
 * screen is fictional sample data. The dashboard is drawn at a fixed design
 * size and scaled to fit its container so it stays crisp and proportional.
 */

const W = 900;
const H = 560;

type NavEntry = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  active?: boolean;
};

const nav: Record<"top" | "sales" | "production", NavEntry[]> = {
  top: [
    { label: "Today", icon: CalendarDays },
    { label: "Tasks", icon: CheckSquare },
    { label: "Dashboards", icon: BarChart3, active: true },
  ],
  sales: [
    { label: "Leads", icon: Filter },
    { label: "My calls", icon: PhoneCall },
    { label: "Quotes", icon: Tag, badge: "16" },
    { label: "Emails", icon: Mail, badge: "6" },
    { label: "Reports", icon: LineChart },
    { label: "Customers", icon: Contact },
  ],
  production: [
    { label: "Active jobs", icon: LayoutGrid, badge: "91" },
    { label: "Create job", icon: ClipboardCheck },
    { label: "Completed jobs", icon: Flag },
  ],
};

const tabs = ["Sales pipeline", "Follow-up & reps", "Production", "Revenue"];
const timeframes = ["This month", "Last month", "This quarter", "Year to date", "Last 12 months", "Custom"];
const sources = ["All sources", "Facebook", "Website form", "Referral", "Internal / phone", "Other"];

const kpis: { label: string; value: string; delta: string; up: boolean | null; note: string }[] = [
  { label: "New leads", value: "24", delta: "\u25B2 18% vs prior", up: true, note: "3 rejected or spam" },
  { label: "Approval rate", value: "83%", delta: "\u25BC 5 pts vs prior", up: false, note: "leads approved for follow-up" },
  { label: "Quote rate", value: "24%", delta: "\u25BC 30 pts vs prior", up: false, note: "approved leads that got a quote" },
  { label: "Close rate", value: "12%", delta: "no change vs prior", up: null, note: "quotes that became a job" },
  { label: "Time to first quote", value: "5.4 days", delta: "\u25BC 1.2 d vs prior", up: true, note: "median, approval \u2192 quote sent" },
];

const funnel = [
  { label: "New leads", count: 24, pct: null, width: "100%" },
  { label: "Approved", count: 20, pct: "83%", width: "83%" },
  { label: "Contacted", count: 14, pct: "70%", width: "58%" },
  { label: "Quote sent", count: 5, pct: "36%", width: "21%" },
  { label: "Became a job", count: 2, pct: "40%", width: "8%" },
];

const weeks = [
  { label: "Dec 1", total: 18, parts: [5, 6, 7] },
  { label: "Dec 8", total: 6, parts: [3, 1, 2] },
];
const weekColors = ["bg-deep-navy", "bg-[#f5a53b]", "bg-[#6ea8fe]"];
const weekLegend = ["Website form", "Referral", "Internal / phone"];

export function Dashboard() {
  return (
    <div className="flex h-full w-full bg-[#f6f8fb] text-[11px] leading-tight text-ink">
      {/* Sidebar */}
      <aside className="flex w-[150px] shrink-0 flex-col bg-deep-navy px-3 py-4 text-white/80">
        <div className="mb-4 flex items-center gap-2 px-1">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/10 text-[13px] font-bold text-mid-mint">
            J
          </span>
          <div>
            <p className="font-heading text-[13px] font-bold text-white">
              Job<span className="text-[#6ea8fe]">Flow</span>
            </p>
            <p className="text-[8px] text-white/55">Demo account</p>
          </div>
        </div>

        {nav.top.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}

        <p className="mb-1 mt-4 px-2 text-[8px] font-semibold uppercase tracking-wider text-[#6ea8fe]">
          Marketing &amp; sales
        </p>
        {nav.sales.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}

        <p className="mb-1 mt-4 px-2 text-[8px] font-semibold uppercase tracking-wider text-[#6ea8fe]">
          Production
        </p>
        {nav.production.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}

        <div className="mt-3 border-t border-white/10 pt-2">
          <NavItem label="Admin" icon={Settings} />
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-white/10 px-1 pt-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f5a53b] text-[9px] font-bold text-deep-navy">
            AD
          </span>
          <div>
            <p className="text-[9px] text-white/80">demo@yourcompany.com</p>
            <p className="text-[7px] text-white/45">ADMIN</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 overflow-hidden px-5 py-3.5">
        <div className="flex items-center justify-between">
          <p className="font-heading text-[19px] font-bold text-deep-navy">
            Dashboards
          </p>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-border bg-white text-[10px] font-bold">
            ?
          </span>
        </div>

        <div className="flex gap-5 border-b border-border text-[10px] font-semibold text-slate">
          {tabs.map((tab, i) => (
            <span
              key={tab}
              className={cn(
                "pb-1.5",
                i === 0 && "-mb-px border-b-2 border-deep-navy text-deep-navy",
              )}
            >
              {tab}
            </span>
          ))}
        </div>

        {/* Timeframe */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-white px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="mr-1 text-[9px] text-slate">Timeframe</span>
            {timeframes.map((t, i) => (
              <Pill key={t} active={i === 0}>
                {t}
              </Pill>
            ))}
          </div>
          <div className="text-right text-[8px] leading-snug text-slate">
            <p>
              <span className="font-semibold text-ink">Dec 1 - Dec 9, 2026</span>{" "}
              compared with Nov 1-9
            </p>
            <p className="font-semibold text-ink underline">
              How these numbers are counted
            </p>
          </div>
        </div>

        {/* Lead source */}
        <div className="flex items-center gap-1.5">
          <span className="mr-1 text-[9px] text-slate">Lead source</span>
          {sources.map((s, i) => (
            <Pill key={s} active={i === 0}>
              {s}
            </Pill>
          ))}
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-5 gap-2">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg border border-border bg-white px-2.5 py-2"
            >
              <p className="text-[8.5px] text-slate">{kpi.label}</p>
              <p className="font-heading text-[18px] font-bold leading-tight text-deep-navy">
                {kpi.value}
              </p>
              <p
                className={cn(
                  "text-[7.5px] font-semibold",
                  kpi.up === null
                    ? "text-slate"
                    : kpi.up
                      ? "text-green-700"
                      : "text-red-600",
                )}
              >
                {kpi.delta}
              </p>
              <p className="mt-0.5 text-[7.5px] text-slate">{kpi.note}</p>
            </div>
          ))}
        </div>

        {/* Panels */}
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
          <div className="min-h-0 overflow-hidden rounded-lg border border-border bg-white px-3 py-2.5">
            <p className="font-heading text-[11px] font-bold text-deep-navy">
              Lead funnel
            </p>
            <p className="mb-2 text-[7.5px] text-slate">
              Leads received in the timeframe; % is conversion from the step above
            </p>
            <div className="space-y-1.5">
              {funnel.map((row) => (
                <div key={row.label}>
                  <div className="mb-0.5 flex justify-between text-[9px] font-semibold">
                    <span>{row.label}</span>
                    <span>
                      {row.count}{" "}
                      {row.pct && (
                        <span className="font-normal text-slate">{row.pct}</span>
                      )}
                    </span>
                  </div>
                  <div className="h-2 rounded-sm bg-[#e8edf5]">
                    <div
                      className="h-full rounded-sm bg-[#2563eb]"
                      style={{ width: row.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="min-h-0 overflow-hidden rounded-lg border border-border bg-white px-3 py-2.5">
            <p className="font-heading text-[11px] font-bold text-deep-navy">
              New leads by week
            </p>
            <p className="text-[7.5px] text-slate">Stacked by source</p>
            <div className="mt-1 flex gap-3 text-[7.5px]">
              {weekLegend.map((l, i) => (
                <span key={l} className="flex items-center gap-1">
                  <span className={cn("h-1.5 w-1.5 rounded-[2px]", weekColors[i])} />
                  {l}
                </span>
              ))}
            </div>
            <div className="mt-2 flex h-[112px] items-end gap-2">
              {weeks.map((w) => (
                <div key={w.label} className="flex flex-1 flex-col items-center">
                  <span className="mb-0.5 text-[7.5px] text-slate">{w.total}</span>
                  <div className="flex w-full flex-col-reverse">
                    {w.parts.map((part, i) => (
                      <div
                        key={i}
                        className={weekColors[i]}
                        style={{ height: part * 5.4 }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-1 flex gap-2 text-center text-[7.5px] text-slate">
              {weeks.map((w) => (
                <span key={w.label} className="flex-1">
                  {w.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pill({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "whitespace-nowrap rounded-full border px-2 py-[3px] text-[8.5px] font-semibold",
        active
          ? "border-deep-navy bg-deep-navy text-white"
          : "border-border bg-white text-ink",
      )}
    >
      {children}
    </span>
  );
}

function NavItem({
  label,
  icon: Icon,
  badge,
  active,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  active?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md px-2 py-[5px] text-[10px]",
        active ? "bg-primary font-semibold text-white" : "text-white/70",
      )}
    >
      <Icon className="h-3 w-3 shrink-0" />
      <span className="flex-1 truncate">{label}</span>
      {badge && (
        <span className="rounded-full bg-white/15 px-1.5 text-[8px] text-white">
          {badge}
        </span>
      )}
    </div>
  );
}

export function LaptopDashboard({ className }: { className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / W);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      className={cn("mx-auto w-full", className)}
      aria-label="JobFlow dashboard overview shown on a laptop (sample data)"
    >
      {/* Lid */}
      <div className="rounded-t-[18px] border border-[#2b3039] bg-[#14171c] p-[2.2%] pb-[2.6%] shadow-[0_30px_80px_rgba(13,31,60,0.35)]">
        <div className="relative">
          <span
            className="absolute -top-[1.6%] left-1/2 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-[#3a404a]"
            aria-hidden
          />
          <div
            ref={frameRef}
            className="relative aspect-[900/560] w-full overflow-hidden rounded-[4px] bg-white"
          >
            <div
              aria-hidden
              className={cn(
                "absolute left-0 top-0 origin-top-left transition-opacity duration-300",
                scale === null ? "opacity-0" : "opacity-100",
              )}
              style={{
                width: W,
                height: H,
                transform: `scale(${scale ?? 0.5})`,
              }}
            >
              <Dashboard />
            </div>
          </div>
        </div>
      </div>

      {/* Base */}
      <div className="relative mx-[-3.5%] h-3 rounded-b-[14px] bg-linear-to-b from-[#c9d0da] to-[#9aa3b0] shadow-[0_14px_24px_rgba(13,31,60,0.25)] sm:h-3.5">
        <span className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#8b94a1]" />
      </div>
      <figcaption className="mt-4 text-center text-[11px] text-slate">
        Sample data for illustration
      </figcaption>
    </figure>
  );
}
