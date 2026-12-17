import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { ARTICLES } from "@/data/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Resources & Insights on NABH Accreditation & Hospital Quality",
  description:
    "Practical guides and articles from ELLITE Consultancy on NABH HCO & SHCO (HOPE), IRDA cashless compliance, Outsourced Quality Departments, SOP documentation, and infection control training.",
  path: "/resources",
  keywords: [
    "NABH Accreditation Guide India",
    "Hospital Quality Management Blog",
    "NABH Documentation Checklist",
    "Outsourced Quality Department Articles",
  ],
});

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-sage-border bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Resources & Insights", path: "/resources" },
            ]}
          />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Knowledge Hub
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Healthcare Quality &amp; NABH Accreditation Resources
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Practical articles and guidance written for hospital owners, medical directors, nursing superintendents, and quality teams across India.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-xl border border-sage-border bg-offwhite p-6 sm:p-8 hover:border-navy/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1 rounded bg-sage px-2.5 py-0.5 font-semibold text-navy">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-xl font-bold text-navy leading-snug">
                    <Link
                      href={`/resources/${article.slug}`}
                      className="hover:text-gold-dark transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-sage-border pt-4">
                  <span className="text-xs font-medium text-ink-muted">
                    By {article.author}
                  </span>
                  <Link
                    href={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
