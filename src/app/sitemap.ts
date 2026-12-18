import type { MetadataRoute } from "next";
import { getInsights, getInsightHref } from "../content/insights";

export const dynamic = "force-static";

const base = "https://wiseoffice.biz";

const staticPaths = [
  "/",
  "/produto/",
  "/precos/",
  "/faq/",
  "/sobre/",
  "/academy/",
  "/contato/",
  "/insights/",
  "/en/insights/",
  "/privacidade/",
  "/termos/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const insightPages = [
    ...getInsights("pt"),
    ...getInsights("en"),
  ].map((insight) => ({
    url: `${base}${getInsightHref(insight)}`,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...staticPaths.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
    })),
    ...insightPages,
  ];
}
