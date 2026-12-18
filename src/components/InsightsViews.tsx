import Image from "next/image";
import Link from "next/link";
import {
  getInsightHref,
  Insight,
  insightLocales,
  InsightLocale,
} from "@/content/insights";

const dateFormatters: Record<InsightLocale, Intl.DateTimeFormat> = {
  pt: new Intl.DateTimeFormat("pt-PT", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }),
  en: new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }),
};

function formatDate(date: string, locale: InsightLocale) {
  return dateFormatters[locale].format(new Date(date));
}

export function InsightsIndex({
  locale,
  insights,
}: {
  locale: InsightLocale;
  insights: Insight[];
}) {
  const labels = insightLocales[locale];
  const [featured, ...otherInsights] = insights;

  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              {labels.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-dark md:text-5xl">
              {labels.heroTitle}
            </h1>
          </div>
          <p className="max-w-2xl text-lg text-muted lg:justify-self-end">
            {labels.heroDescription}
          </p>
        </div>
      </section>

      {featured ? (
        <section className="mx-auto w-full max-w-6xl px-6 pb-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
            {labels.latestLabel}
          </p>
          <Link
            href={getInsightHref(featured)}
            className="group grid overflow-hidden rounded-3xl border border-dark/10 bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="relative aspect-video overflow-hidden bg-light lg:aspect-auto lg:min-h-[430px]">
              <Image
                src={featured.coverImage}
                alt={featured.coverAlt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-left transition duration-500 group-hover:scale-[1.03]"
                priority
              />
            </div>
            <div className="flex flex-col justify-between p-7 md:p-10">
              <div className="space-y-5">
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-muted">
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-dark">
                    {featured.category}
                  </span>
                  <span className="rounded-full bg-background px-3 py-1">
                    {formatDate(featured.date, locale)}
                  </span>
                  <span className="rounded-full bg-background px-3 py-1">
                    {featured.readingTime}
                  </span>
                </div>
                <div className="space-y-3">
                  <h2 className="text-3xl font-semibold leading-tight text-dark">
                    {featured.title}
                  </h2>
                  <p className="text-base leading-7 text-muted">
                    {featured.excerpt}
                  </p>
                </div>
              </div>
              <span className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-dark">
                {labels.readArticle}
              </span>
            </div>
          </Link>
        </section>
      ) : (
        <section className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="rounded-3xl border border-dark/10 bg-surface p-8">
            <h2 className="text-2xl font-semibold text-dark">
              {labels.emptyTitle}
            </h2>
            <p className="mt-3 text-muted">{labels.emptyDescription}</p>
          </div>
        </section>
      )}

      {otherInsights.length > 0 ? (
        <section className="mx-auto w-full max-w-6xl px-6 pb-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
            {labels.allLabel}
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherInsights.map((insight) => (
              <Link
                key={insight.slug}
                href={getInsightHref(insight)}
                className="group overflow-hidden rounded-2xl border border-dark/10 bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-video overflow-hidden bg-light">
                  <Image
                    src={insight.coverImage}
                    alt={insight.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-3 p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                    {insight.category}
                  </p>
                  <h2 className="text-xl font-semibold leading-tight text-dark">
                    {insight.title}
                  </h2>
                  <p className="text-sm leading-6 text-muted">
                    {insight.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export function InsightArticle({
  locale,
  insight,
}: {
  locale: InsightLocale;
  insight: Insight;
}) {
  const labels = insightLocales[locale];
  const ctaTitle = insight.ctaTitle ?? labels.ctaTitle;
  const ctaDescription = insight.ctaDescription ?? labels.ctaDescription;

  return (
    <article className="bg-background">
      <header className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <Link
              href={labels.insightsPath}
              className="inline-flex text-sm font-semibold text-muted transition hover:text-dark"
            >
              {labels.backToInsights}
            </Link>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3 text-xs font-semibold text-muted">
                <span className="rounded-full bg-primary/20 px-3 py-1 text-dark">
                  {insight.category}
                </span>
                <span className="rounded-full bg-surface px-3 py-1">
                  {formatDate(insight.date, locale)}
                </span>
                <span className="rounded-full bg-surface px-3 py-1">
                  {labels.minutesLabel}: {insight.readingTime}
                </span>
              </div>
              <h1 className="text-3xl font-semibold leading-tight text-dark md:text-5xl">
                {insight.title}
              </h1>
              <p className="text-lg leading-8 text-muted">{insight.excerpt}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {insight.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-dark/10 bg-surface px-3 py-1 text-xs font-semibold text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-dark/10 bg-light shadow-lg">
            <Image
              src={insight.coverImage}
              alt={insight.coverAlt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-[minmax(0,760px)_1fr]">
        <div className="space-y-12">
          {insight.sections.map((section) => (
            <section key={section.heading} className="space-y-5">
              <h2 className="text-2xl font-semibold leading-tight text-dark md:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-muted">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="space-y-3 rounded-2xl border border-dark/10 bg-surface p-6">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-base leading-7 text-muted"
                    >
                      <span className="mt-3 h-2 w-2 flex-none rounded-full bg-primary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.subsections?.map((subsection) => (
                <div key={subsection.heading} className="space-y-3 pt-2">
                  <h3 className="text-xl font-semibold text-dark">
                    {subsection.heading}
                  </h3>
                  {subsection.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-3xl border border-dark/10 bg-surface p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                WiseOffice
              </p>
              <h2 className="mt-3 text-xl font-semibold text-dark">
                {ctaTitle}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                {ctaDescription}
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/contato"
                  className="inline-flex justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-dark"
                >
                  {labels.ctaPrimary}
                </Link>
                <Link
                  href="/produto"
                  className="inline-flex justify-center rounded-full border border-dark/15 bg-white px-5 py-2 text-sm font-semibold text-dark"
                >
                  {labels.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-6xl px-6 py-14">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                WiseOffice
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-dark">
                {ctaTitle}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                {ctaDescription}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contato"
                className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-dark"
              >
                {labels.ctaPrimary}
              </Link>
              <Link
                href="/produto"
                className="rounded-full border border-dark/15 bg-white px-5 py-2 text-sm font-semibold text-dark"
              >
                {labels.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
