import type { Metadata } from "next";
import { InsightsIndex } from "@/components/InsightsViews";
import { getInsights } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights | WiseOffice",
  description:
    "Consultative and technical content on automation, management, billing, productivity and operational growth.",
  alternates: {
    canonical: "/en/insights",
    languages: {
      pt: "/insights",
      en: "/en/insights",
    },
  },
};

export default function EnglishInsightsPage() {
  return <InsightsIndex locale="en" insights={getInsights("en")} />;
}
