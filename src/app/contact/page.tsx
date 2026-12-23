import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/ComingSoonPage";

export const metadata: Metadata = {
  title: "Contact Us — Coming Soon",
  description: "PayerMD Contact Us page is coming soon.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <ComingSoonPage
      title="Contact Us"
      categoryLabel="Company"
      parentLabel="About Us"
      parentHref="/about"
    />
  );
}
