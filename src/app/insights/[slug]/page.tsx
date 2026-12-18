import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticle } from "@/components/InsightsViews";
import { getInsight, getInsights } from "@/content/insights";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getInsights("pt").map((insight) => ({
    slug: insight.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight("pt", slug);

  if (!insight) {
    return {};
  }

  return {
    title: insight.metaTitle,
    description: insight.metaDescription,
    keywords: insight.metaKeywords,
    openGraph: {
      title: insight.metaTitle,
      description: insight.metaDescription,
      type: "article",
      publishedTime: insight.date,
      images: [
        {
          url: insight.coverImage,
          alt: insight.coverAlt,
        },
      ],
    },
    alternates: {
      canonical: `/insights/${insight.slug}`,
    },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsight("pt", slug);

  if (!insight) {
    notFound();
  }

  return <InsightArticle locale="pt" insight={insight} />;
}
