import type { Metadata } from "next";
import { getPageContent } from "@/lib/content";
import { ContentPageTemplate } from "@/components/ContentPageTemplate";

export const metadata: Metadata = {
  title: "About Us | PayerMD Medical Billing Solutions",
  description:
    "Learn about PayerMD, a U.S.-based medical billing and Revenue Cycle Management partner headquartered in Sheridan, Wyoming serving healthcare practices across all 50 states.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const page = getPageContent("about");
  if (!page) return null;
  return <ContentPageTemplate page={page} />;
}

