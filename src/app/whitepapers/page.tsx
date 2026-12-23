import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/ComingSoonPage";

export const metadata: Metadata = {
  title: "Whitepapers — Coming Soon",
  description: "PayerMD Whitepapers page is coming soon.",
  alternates: { canonical: "/whitepapers" },
};

export default function WhitepapersPage() {
  return (
    <ComingSoonPage
      title="Whitepapers"
      categoryLabel="Resources"
      parentLabel="Blog"
      parentHref="/blog"
    />
  );
}
