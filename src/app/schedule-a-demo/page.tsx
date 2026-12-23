import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/ComingSoonPage";

export const metadata: Metadata = {
  title: "Schedule a Demo — Coming Soon",
  description: "PayerMD Schedule a Demo page is coming soon.",
  alternates: { canonical: "/schedule-a-demo" },
};

export default function ScheduleDemoPage() {
  return (
    <ComingSoonPage
      title="Schedule a Demo"
      categoryLabel="Company"
      parentLabel="About Us"
      parentHref="/about"
    />
  );
}
