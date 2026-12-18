import type { Metadata } from "next";
import { InsightsIndex } from "@/components/InsightsViews";
import { getInsights } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights | WiseOffice",
  description:
    "Conteúdos consultivos e técnicos sobre automação, gestão, faturação, produtividade e crescimento operacional.",
  alternates: {
    canonical: "/insights",
    languages: {
      pt: "/insights",
      en: "/en/insights",
    },
  },
};

export default function InsightsPage() {
  return <InsightsIndex locale="pt" insights={getInsights("pt")} />;
}
