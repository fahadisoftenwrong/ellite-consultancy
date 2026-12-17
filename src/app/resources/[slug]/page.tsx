import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, CheckCircle2, Clock, User } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { buildPageMetadata, getArticleSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested healthcare quality resource could not be found.",
      path: `/resources/${slug}`,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/resources/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    notFound();
  }

  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <>
      <JsonLd
        data={getArticleSchema({
          title: article.title,
          description: article.excerpt,
          path: `/resources/${article.slug}`,
          publishedTime: article.publishedAt,
          authorName: article.author,
        })}
      />

      <article>
        <header className="border-b border-sage-border bg-offwhite">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Resources", path: "/resources" },
                { name: article.category, path: `/resources/${article.slug}` },
              ]}
            />

            <span className="inline-block rounded bg-sage px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
              {article.category}
            </span>

            <h1 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl leading-tight">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              {article.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-ink-muted border-t border-sage-border pt-4">
              <span className="inline-flex items-center gap-1.5 font-medium text-navy">
                <User className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                {article.readingTime}
              </span>
            </div>
          </div>
        </header>

        <div className="bg-white border-b border-sage-border">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3.5">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-base leading-relaxed text-ink-muted"
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="mt-3 space-y-2 rounded-lg border border-sage-border bg-offwhite p-5 text-sm sm:text-base text-ink">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-gold-dark mt-1"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="border-t border-sage-border pt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Resources</span>
              </Link>
              <Link
                href="/nabh-accreditation-consultancy"
                className="text-sm font-semibold text-navy hover:text-gold-dark"
              >
                Explore NABH Accreditation Consultancy &rarr;
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Resources */}
      <section className="bg-sage/35 border-b border-sage-border">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-heading text-lg font-bold text-navy">
            Further Reading
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/resources/${rel.slug}`}
                className="rounded-xl border border-sage-border bg-white p-5 hover:border-navy transition-colors"
              >
                <span className="text-xs font-semibold text-gold-dark">
                  {rel.category}
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-navy">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
