import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata, getServiceSchema } from "@/lib/seo";
import {
  CORE_SERVICES,
  PDF_SERVICE_MATRIX,
  THREE_STAGE_APPROACH,
} from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Hospital Quality & NABH Consultancy Services in India",
  description:
    "Explore ELLITE Consultancy's services: NABH HCO & SHCO (HOPE) Accreditation, Outsourced Quality Department, Hospital Quality Management, CGHS & Cashless Empanelment, Dental, Eye, AYUSH, Wellness, NABL ISO 15189 & Staff Training.",
  path: "/services",
  keywords: [
    "NABH Consultancy for Hospitals",
    "Hospital Quality Management Services",
    "Outsourced Quality Department for Hospitals",
    "CGHS Cashless Empanelment Consultants",
    "NABL ISO 15189 Consultancy",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          name: "Healthcare Quality & NABH Accreditation Consultancy Services",
          description:
            "Comprehensive NABH accreditation consultancy, Outsourced Quality Department, Hospital Quality Management, Documentation, Staff Training, NABL ISO 15189, and CGHS/Cashless empanelment advisory.",
          path: "/services",
          serviceType: "Healthcare Quality & Accreditation Consulting",
        })}
      />

      <section className="border-b border-sage-border bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Consultancy Directory
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              End-to-End Healthcare Quality &amp; Accreditation Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              From multi-specialty hospitals preparing for full NABH HCO accreditation to smaller nursing homes, clinics, diagnostic labs, and facilities seeking an Outsourced Quality Department, our services adapt to your scale and clinical priorities.
            </p>
          </div>
        </div>
      </section>

      {/* Core Service Pillars */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Core Service Pillars
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col justify-between rounded-xl border border-sage-border bg-offwhite p-6"
              >
                <div>
                  <span
                    className={`inline-block rounded px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                      service.isPrimary
                        ? "bg-navy text-gold"
                        : "bg-sage text-navy"
                    }`}
                  >
                    {service.shortTag}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-sage-border pt-4">
                    {service.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-ink">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark"
                >
                  <span>Detailed Service Overview</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Speciality Matrix */}
      <section className="bg-sage/40 border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold text-navy">
              Accreditation &amp; Empanelment Standards Covered
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              We support healthcare organisations across nine distinct accreditation and empanelment frameworks.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-sage-border bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-sage-border bg-navy text-white text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Service</th>
                  <th className="px-6 py-4 font-semibold">Applicable To</th>
                  <th className="px-6 py-4 font-semibold">What It Covers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-border">
                {PDF_SERVICE_MATRIX.map((row) => (
                  <tr key={row.service} className="hover:bg-offwhite transition-colors">
                    <td className="px-6 py-4 font-semibold text-navy">
                      <Link href={row.href} className="hover:text-gold-dark">
                        {row.service}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-ink-muted">{row.applicableTo}</td>
                    <td className="px-6 py-4 text-ink">{row.coverage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3-Stage Process */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Structured Three-Stage Implementation Process
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {THREE_STAGE_APPROACH.map((stage) => (
              <div
                key={stage.stage}
                className="rounded-xl border border-sage-border bg-offwhite p-6"
              >
                <span className="rounded bg-navy px-2.5 py-1 text-xs font-bold text-gold">
                  {stage.stage}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-navy">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{stage.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-sage-border pt-4 text-sm text-ink">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
