import type { Metadata } from "next";
import { BlogIndex } from "@/components/sections/resources/BlogIndex";
import { siteConfig } from "@/config/site";

const url = `${siteConfig.url}/resources/blog/`;
const title = "Marketing Blog: SEO, AI and Growth Tips";
const description =
  "Practical articles on SEO, AI, social media, content marketing and web performance from the 247 Digital Pro team, for service businesses and entrepreneurs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title,
    description,
    url,
    siteName: siteConfig.name,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function BlogPage() {
  return <BlogIndex />;
}
