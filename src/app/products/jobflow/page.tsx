import type { Metadata } from "next";
import { JobFlowLanding } from "@/components/products/JobFlowLanding";

export const metadata: Metadata = {
  title: "JobFlow - One Flexible System for Leads, Quotes, Orders and Production",
  description:
    "JobFlow brings lead management, follow-ups, quotes, sales orders, invoicing, and production tracking into one flexible system that adapts to your workflow.",
};

export default function JobFlowPage() {
  return <JobFlowLanding />;
}
