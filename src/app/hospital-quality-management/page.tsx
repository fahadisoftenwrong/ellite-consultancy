import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileCheck2, FlaskConical, Globe2, ShieldCheck } from "lucide-react";
import { buildPageMetadata, getServiceSchema } from "@/lib/seo";
import type { FaqItem } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Hospital Quality Management Services, CGHS Empanelment & NABL ISO 15189",
  description:
    "Comprehensive Hospital Quality Management Services in India: clinical governance, KPI & QIP frameworks, CGHS & IRDA cashless empanelment, NABL (ISO 15189) lab readiness, and MVTF empanelment.",
  path: "/hospital-quality-management",
  keywords: [
    "Hospital Quality Management Services",
    "CGHS Cashless Empanelment Consultants",
    "NABL ISO 15189 Consultancy India",
    "MVTF Empanelment Consultants",
  ],
});

const HQM_FAQS: FaqItem[] = [
  {
    question: "How is Hospital Quality Management broader than accreditation alone?",
    answer:
      "Hospital Quality Management establishes enduring operational discipline—clear SOPs, monitored KPIs, Quality Improvement Programmes (QIPs), clinical audits, and infection control practices—that improve patient safety, reduce clinical errors, and support both regulatory compliance and insurer empanelment.",
  },
  {
    question: "Does ELLITE Consultancy support CGHS and cashless insurer empanelment?",
    answer:
      "Yes. We guide hospitals on the documentation, NABH Entry Level compliance (as mandated by IRDA for cashless services), and operational criteria required for CGHS and insurance panel empanelment.",
  },
  {
    question: "Do you also assist diagnostic and pathology laboratories?",
    answer:
      "Yes. We prepare diagnostic and pathology laboratories for NABL accreditation under ISO 15189, aligning quality manuals, equipment calibration, internal quality control, and laboratory safety processes.",
  },
  {
    question: "What is MVTF Empanelment?",
    answer:
      "Medical Value Travel Facilitator (MVTF) empanelment supports hospitals and medical value travel facilitators seeking structured recognition and compliance for international patient coordination.",
  },
];

export default function HospitalQualityManagementPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HQM_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          getServiceSchema({
            name: "Hospital Quality Management Services",
            description:
              "Structured hospital quality management systems, KPI & QIP governance, CGHS & cashless empanelment advisory, NABL ISO 15189 laboratory preparation, and MVTF empanelment.",
            path: "/hospital-quality-management",
            serviceType: "Hospital Quality Management Consulting",
          }),
          faqSchema,
        ]}
      />

      <section className="border-b border-sage-border bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              {
                name: "Hospital Quality Management",
                path: "/hospital-quality-management",
              },
            ]}
          />
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Clinical Governance &amp; Empanelment
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Hospital Quality Management Services &amp; Empanelment Advisory
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Build measurable patient safety, clinical audit discipline, and panel eligibility across hospital departments, diagnostic laboratories, and international care workflows.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/contact-us?service=Hospital+Quality+Management+%26+Audits#consultation-form"
                className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
              >
                <span>Schedule Quality Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/outsourced-quality-department"
                className="inline-flex items-center gap-2 rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
              >
                <span>Outsourced Quality Department</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            Core Quality &amp; Empanelment Programmes
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div
              id="empanelment"
              className="rounded-xl border border-sage-border bg-offwhite p-6 sm:p-7"
            >
              <FileCheck2 className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-xl font-bold text-navy">
                CGHS &amp; Cashless Insurer Empanelment
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                With IRDA mandating NABH Entry Level compliance for insurer-empanelled cashless services, we help hospitals close statutory and clinical readiness gaps for CGHS, TPA, and cashless panels.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>Gap review against CGHS &amp; insurer empanelment checklists</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>NABH Entry Level alignment for cashless service continuity</span>
                </li>
              </ul>
            </div>

            <div
              id="nabl"
              className="rounded-xl border border-sage-border bg-offwhite p-6 sm:p-7"
            >
              <FlaskConical className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-xl font-bold text-navy">
                NABL – Medical Laboratories (ISO 15189)
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                Structured preparation for hospital-based and standalone diagnostic and pathology laboratories pursuing NABL accreditation under ISO 15189 standards.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>Quality manual, SOPs &amp; pre-analytical to post-analytical controls</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>Internal audit readiness &amp; technical competence documentation</span>
                </li>
              </ul>
            </div>

            <div
              id="mvtf"
              className="rounded-xl border border-sage-border bg-offwhite p-6 sm:p-7"
            >
              <Globe2 className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-xl font-bold text-navy">
                MVTF Empanelment Support
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                Dedicated guidance for healthcare facilities and medical value travel facilitators seeking Medical Value Travel Facilitator (MVTF) empanelment.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>Process alignment for international patient coordination &amp; safety</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>Documentation &amp; readiness preparation for empanelment review</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-sage-border bg-offwhite p-6 sm:p-7">
              <ShieldCheck className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-xl font-bold text-navy">
                KPI Governance, QIPs &amp; Clinical Audits
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                Turn hospital quality from reactive firefighting into systematic management review with practical Key Performance Indicators (KPIs) and structured clinical audits.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>Selection and ongoing tracking of clinical &amp; operational KPIs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>Quality Improvement Programmes (QIP) &amp; root-cause action plans</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/nabh-accreditation-consultancy" className="text-navy hover:text-gold-dark">
              Explore NABH Accreditation Consultancy &rarr;
            </Link>
            <Link href="/nabh-documentation-implementation" className="text-navy hover:text-gold-dark">
              Explore Documentation &amp; Implementation &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <FaqSection faqs={HQM_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Strengthen Clinical Governance & Panel Readiness"
        description="Talk to ELLITE Consultancy about Hospital Quality Management, CGHS/Cashless empanelment, NABL (ISO 15189), or MVTF compliance."
        primaryHref="/contact-us?service=Hospital+Quality+Management+%26+Audits#consultation-form"
      />
    </>
  );
}
