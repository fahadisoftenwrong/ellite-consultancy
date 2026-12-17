import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";
import {
  CORE_SERVICES,
  ELLITE_STRENGTHS,
  HOME_FAQS,
  NABH_STANDARD_AREAS,
  PDF_SERVICE_MATRIX,
  THREE_STAGE_APPROACH,
  WHY_ACCREDITATION_MATTERS,
} from "@/data/services";
import { FaqSection } from "@/components/FaqSection";
import { ConsultationForm } from "@/components/ConsultationForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title:
    "NABH Accreditation Consultants in India & Outsourced Quality Department | ELLITE Consultancy",
  description:
    "ELLITE Consultancy provides end-to-end NABH Accreditation Consultancy (HCO, SHCO, Dental, Eye, AYUSH), Outsourced Hospital Quality Department, Hospital Quality Management, Documentation & Staff Training across Mumbai and India.",
  path: "/",
  keywords: [
    "NABH Accreditation Consultants in India",
    "NABH Consultancy for Hospitals",
    "NABH Consultants in Mumbai",
    "Outsourced Quality Department for Hospitals",
    "Hospital Quality Management Services",
    "NABH Documentation and Training",
  ],
});

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* 2. Hero Section */}
      <section className="relative border-b border-sage-border bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-sage px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span>Healthcare Quality &amp; Accreditation Partner</span>
              </div>

              <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
                NABH Accreditation Consultancy &amp; Outsourced Quality Governance for Hospitals
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-ink-muted">
                ELLITE Consultancy partners with hospitals, nursing homes, clinics, and diagnostic centres across Mumbai and India to achieve accreditation and build clinical quality systems that sustain excellence every day.
              </p>

              {/* Immediate visibility of the two primary offerings */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <Link
                  href="/nabh-accreditation-consultancy"
                  className="group rounded-lg border border-sage-border bg-white p-4 shadow-xs hover:border-navy transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      Primary Offering 01
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-navy opacity-70 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 font-heading text-base font-bold text-navy">
                    NABH Accreditation Consultancy
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    HCO (50+ beds), SHCO (&lt;50 beds / HOPE), Dental, Eye, AYUSH &amp; Cashless Empanelment.
                  </p>
                </Link>

                <Link
                  href="/outsourced-quality-department"
                  className="group rounded-lg border border-sage-border bg-white p-4 shadow-xs hover:border-navy transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      Primary Offering 02
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-navy opacity-70 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 font-heading text-base font-bold text-navy">
                    Outsourced Quality Department
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Ongoing Quality Professionals &amp; ICNs for audits, KPIs, QIPs &amp; infection control.
                  </p>
                </Link>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Link
                  href="/contact-us#consultation-form"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-light transition-colors"
                >
                  <span>Schedule a Hospital Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-sage-border bg-white px-6 py-3.5 text-sm font-semibold text-navy hover:bg-sage transition-colors"
                >
                  <span>Explore All Services</span>
                </Link>
              </div>
            </div>

            {/* Right executive visual panel */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-sage-border bg-navy p-6 sm:p-8 text-white shadow-md">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {SITE_CONFIG.tagline}
                </p>
                <blockquote className="mt-4 font-heading text-lg sm:text-xl font-semibold leading-snug text-white">
                  &ldquo;{SITE_CONFIG.quote}&rdquo;
                </blockquote>

                <div className="mt-6 border-t border-white/15 pt-5 space-y-3 text-sm text-sage/90">
                  <div className="flex items-start gap-3">
                    <Stethoscope className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      Led by experienced <strong className="text-white">Quality Professionals</strong> &amp;{" "}
                      <strong className="text-white">Infection Control Nurses (ICNs)</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      Serving multi-specialty hospitals, nursing homes, dental &amp; eye centres, diagnostic labs, and AYUSH facilities
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClipboardCheck className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      Structured 3-Stage delivery: Assess &amp; Document &rarr; Implement &amp; Train &rarr; Monitor &amp; Apply
                    </span>
                  </div>
                </div>

                <div className="mt-6 rounded-lg bg-white/8 px-4 py-3 text-xs text-sage/90 flex items-center justify-between gap-2">
                  <div>
                    <span className="block font-semibold text-white">
                      {SITE_CONFIG.consultant.name}
                    </span>
                    <span>{SITE_CONFIG.consultant.role}</span>
                  </div>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded border border-gold/60 px-3 py-1.5 font-semibold text-gold hover:bg-gold hover:text-navy transition-colors"
                  >
                    Connect
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Brief Introduction to ELLITE Consultancy */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                About ELLITE Consultancy
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Practical Systems Built for Real Clinical Practice
              </h2>
              <p className="mt-4 text-sm font-medium text-ink-muted">
                Hospital Division &middot; Andheri (E), Mumbai &amp; Pan-India
              </p>
              <Link
                href="/about-us"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
              >
                <span>Read more about our team and commitment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                ELLITE Consultancy is a dedicated healthcare quality and accreditation consultancy committed to strengthening healthcare organisations through structured quality management, regulatory compliance, and continuous improvement.
              </p>
              <p>
                Our team comprises experienced Quality Professionals and Infection Control Nurses (ICNs) with hands-on exposure to hospital quality management systems, infection prevention and control, patient safety initiatives, clinical documentation, and accreditation requirements.
              </p>
              <p>
                We recognise that achieving accreditation involves much more than maintaining files. It requires establishing effective systems, engaging doctors, nurses, and support teams, and ensuring quality and patient safety become part of everyday hospital operations—tailored to your infrastructure, operational maturity, and budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Services Overview */}
      <section className="bg-sage/45 border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Our Consultancy Services
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Comprehensive Healthcare Quality &amp; Accreditation Services
              </h2>
              <p className="mt-3 text-base text-ink-muted">
                Supporting healthcare organisations of every bed capacity and speciality—from NABH and NABL preparation to outsourced quality governance.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors shrink-0"
            >
              <span>View full service directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 5 Core Service Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.slug}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-shadow hover:shadow-md ${
                  service.isPrimary
                    ? "border-navy/25 bg-white ring-1 ring-navy/10"
                    : "border-sage-border bg-white"
                }`}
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
                    <Link href={service.href} className="hover:text-gold-dark transition-colors">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-sage-border pt-4">
                    {service.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-sm text-ink"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-gold-dark mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Complete Speciality & Empanelment Scope Table from PDF */}
          <div className="mt-12 rounded-xl border border-sage-border bg-white overflow-hidden">
            <div className="border-b border-sage-border bg-navy px-6 py-4 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="font-heading text-base sm:text-lg font-bold">
                Accreditation &amp; Empanelment Programmes Supported
              </h3>
              <span className="text-xs text-sage/80">
                Applicable across hospitals, clinics &amp; diagnostic centres
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-sage-border bg-sage/60 text-xs uppercase tracking-wider text-navy">
                    <th className="px-6 py-3.5 font-semibold">Service</th>
                    <th className="px-6 py-3.5 font-semibold">Applicable To</th>
                    <th className="px-6 py-3.5 font-semibold">What It Covers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-border">
                  {PDF_SERVICE_MATRIX.map((row) => (
                    <tr key={row.service} className="hover:bg-offwhite transition-colors">
                      <td className="px-6 py-3.5 font-semibold text-navy">
                        <Link href={row.href} className="hover:text-gold-dark transition-colors">
                          {row.service}
                        </Link>
                      </td>
                      <td className="px-6 py-3.5 text-ink-muted">{row.applicableTo}</td>
                      <td className="px-6 py-3.5 text-ink">{row.coverage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NABH Accreditation Process (3-Stage Approach + 8 NABH Standard Chapters) */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              NABH Accreditation Process
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Our Three-Stage Accreditation Roadmap
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Our work is organised into three practical stages so hospital management always knows where the organisation stands and what comes next.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {THREE_STAGE_APPROACH.map((stage) => (
              <div
                key={stage.stage}
                className="rounded-xl border border-sage-border bg-offwhite p-6 flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-navy px-2.5 py-1 text-xs font-bold tracking-wider text-gold">
                    {stage.stage}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{stage.summary}</p>
                <ul className="mt-5 space-y-2.5 border-t border-sage-border pt-4 text-sm text-ink">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-navy mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 8 Core NABH Chapters Covered */}
          <div className="mt-10 rounded-xl border border-sage-border bg-sage/50 p-6 sm:p-8">
            <h3 className="font-heading text-lg font-bold text-navy">
              What We Help You Put in Place Across NABH Hospital Standards
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted">
              Across all three stages, our consultancy aligns your hospital across the core NABH standard chapters:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {NABH_STANDARD_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-2.5 rounded-lg border border-sage-border bg-white p-3.5 text-sm font-medium text-navy"
                >
                  <Award className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dedicated Outsourced Quality Department Section */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Dedicated Service Pillar
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Outsourced Quality Department for Hospitals
              </h2>
              <p className="mt-4 text-base text-sage/85 leading-relaxed">
                Accreditation is not a one-time certificate—it is an ongoing operational discipline. For hospitals that want reliable year-round compliance without the overhead of building an internal department from scratch, ELLITE Consultancy serves as your dedicated quality partner.
              </p>

              <ul className="mt-6 space-y-3 text-sm sm:text-base text-sage/90">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                  <span>
                    Regular on-site &amp; structured support from experienced Quality Professionals and Infection Control Nurses (ICNs)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                  <span>
                    Continuous monitoring of Key Performance Indicators (KPIs), clinical audits, and Quality Improvement Programmes (QIPs)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                  <span>
                    Ongoing staff induction, safety code drills, and infection control surveillance to prevent post-audit slippage
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                  <span>
                    Surveillance audit readiness, documentation updates, and statutory compliance tracking
                  </span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/outsourced-quality-department"
                  className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-white transition-colors"
                >
                  <span>Explore Outsourced Quality Model</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us#consultation-form"
                  className="inline-flex items-center gap-2 rounded-md border border-sage/30 px-5 py-3 text-sm font-semibold text-white hover:border-gold hover:text-gold transition-colors"
                >
                  <span>Discuss Monthly Retainer</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-navy-dark shadow-lg">
                <Image
                  src="/images/quality-department.jpg"
                  alt="Healthcare quality manager and Infection Control Nurse reviewing hospital safety protocols during a clinical ward inspection"
                  width={960}
                  height={720}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Why Choose ELLITE */}
      <section className="bg-offwhite border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Why Choose ELLITE
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Built Around Practical Implementation &amp; Measurable Compliance
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Four core strengths define how we partner with hospital owners, administrators, and clinical leaders.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ELLITE_STRENGTHS.map((strength, idx) => {
              const icons = [FileText, GraduationCap, ShieldCheck, Users];
              const IconComponent = icons[idx % icons.length];
              return (
                <div
                  key={strength.title}
                  className="rounded-xl border border-sage-border bg-white p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sage text-navy">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {strength.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Why Accreditation Matters */}
          <div className="mt-12 rounded-xl border border-sage-border bg-white p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-navy">
              Why Accreditation Matters for Your Healthcare Organisation
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {WHY_ACCREDITATION_MATTERS.map((item) => (
                <div key={item.title} className="border-l-2 border-gold pl-4">
                  <h4 className="font-heading text-base font-semibold text-navy">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Our Approach / Methodology */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Our Methodology
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Collaborative, Tailored &amp; Clinical-Outcome Focused
              </h2>
              <p className="mt-4 text-base text-ink-muted leading-relaxed">
                At ELLITE Consultancy, we believe quality must be reflected in actual clinical practices and patient care outcomes—not confined to manuals kept in an office cabinet.
              </p>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                Because every hospital differs in infrastructure, staffing, operational maturity, and accreditation readiness, our guidance is tailored to your organisation with an emphasis on practical implementation, resource optimisation, and cost-effectiveness.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/nabh-documentation-implementation"
                  className="rounded-md border border-sage-border bg-offwhite px-4 py-2 text-sm font-semibold text-navy hover:bg-sage transition-colors"
                >
                  Documentation &amp; Implementation &rarr;
                </Link>
                <Link
                  href="/staff-training"
                  className="rounded-md border border-sage-border bg-offwhite px-4 py-2 text-sm font-semibold text-navy hover:bg-sage transition-colors"
                >
                  Staff Training Programmes &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-sage-border bg-sage/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  01 &middot; Management Alignment
                </p>
                <p className="mt-2 font-heading text-base font-bold text-navy">
                  Clear Accountability
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Transparent stage-by-stage milestones so directors and medical superintendents track readiness effortlessly.
                </p>
              </div>
              <div className="rounded-lg border border-sage-border bg-sage/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  02 &middot; Clinical Engagement
                </p>
                <p className="mt-2 font-heading text-base font-bold text-navy">
                  Doctors &amp; Nursing Buy-In
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Hands-on ward, OT, ICU, pharmacy, and nursing station coaching that respects clinical workflows.
                </p>
              </div>
              <div className="rounded-lg border border-sage-border bg-sage/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  03 &middot; Statutory Rigour
                </p>
                <p className="mt-2 font-heading text-base font-bold text-navy">
                  Legal &amp; MOU Readiness
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Structured tracking of statutory licenses, biomedical waste compliance, fire safety, and outsourced MOUs.
                </p>
              </div>
              <div className="rounded-lg border border-sage-border bg-sage/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  04 &middot; Continuity
                </p>
                <p className="mt-2 font-heading text-base font-bold text-navy">
                  Beyond Accreditation
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">
                  KPIs, clinical audits, and QIP reviews designed to keep standards active long after assessor sign-off.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Client Credibility & Engagement Standards (No fabricated testimonials/stats) */}
      <section className="bg-sage/35 border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-sage-border bg-white p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Client Confidentiality &amp; Partner Standards
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy">
                  Trusted Advisory Built on Operational Discretion
                </h2>
                <p className="mt-3 text-base text-ink-muted leading-relaxed">
                  We work closely with hospital owners, medical directors, and nursing superintendents under strict institutional confidentiality. Client hospital endorsements and project references are shared directly with prospective healthcare leadership during formal consultation discussions.
                </p>
              </div>
              <div className="lg:col-span-5 rounded-lg border border-sage-border bg-offwhite p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy">
                  What Every Engagement Includes
                </p>
                <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                    <span>Written gap assessment &amp; scope definition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                    <span>Dedicated Quality &amp; ICN advisory involvement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                    <span>Pre-audit mock assessment prior to NABH submission</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <section className="bg-offwhite border-b border-sage-border">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <FaqSection faqs={HOME_FAQS} />
        </div>
      </section>

      {/* 11. Consultation Enquiry CTA */}
      <section id="consultation" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Begin Your Quality Journey
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Request a Hospital Consultation
              </h2>
              <p className="mt-4 text-base text-ink-muted leading-relaxed">
                Whether you are preparing a new hospital for NABH Entry Level or full accreditation, seeking CGHS &amp; cashless empanelment, or looking to establish an Outsourced Quality Department, share your requirements below.
              </p>

              <div className="mt-6 space-y-3 rounded-xl border border-sage-border bg-sage/40 p-5 text-sm">
                <p className="font-heading font-bold text-navy">
                  Direct Consultancy Desk
                </p>
                <p className="text-ink-muted">
                  <strong className="text-navy">{SITE_CONFIG.consultant.name}</strong> &middot;{" "}
                  {SITE_CONFIG.consultant.role}
                </p>
                <p className="text-ink-muted">
                  Phone:{" "}
                  <a
                    href={`tel:${SITE_CONFIG.contact.primaryPhone.replace(/[^+\d]/g, "")}`}
                    className="font-semibold text-navy hover:text-gold-dark"
                  >
                    {SITE_CONFIG.contact.primaryPhoneDisplay}
                  </a>{" "}
                  /{" "}
                  <a
                    href={`tel:${SITE_CONFIG.contact.secondaryPhone.replace(/[^+\d]/g, "")}`}
                    className="font-semibold text-navy hover:text-gold-dark"
                  >
                    {SITE_CONFIG.contact.secondaryPhoneDisplay}
                  </a>
                </p>
                <p className="text-ink-muted">
                  Email:{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-semibold text-navy hover:text-gold-dark"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
                <p className="text-ink-muted">
                  {SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.addressLine2}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
