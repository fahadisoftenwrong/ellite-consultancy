import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Award, CheckCircle2, ShieldCheck } from "lucide-react";
import { buildPageMetadata, getServiceSchema } from "@/lib/seo";
import {
  NABH_STANDARD_AREAS,
  THREE_STAGE_APPROACH,
  WHY_ACCREDITATION_MATTERS,
  type FaqItem,
} from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "NABH Accreditation Consultancy for Hospitals (HCO, SHCO, Dental & Eye)",
  description:
    "Dedicated NABH Accreditation Consultants in India for HCO (50+ beds), SHCO (<50 beds / HOPE scheme), Dental & Eye Clinics, AYUSH, Wellness Centres & IRDA Cashless Empanelment.",
  path: "/nabh-accreditation-consultancy",
  keywords: [
    "NABH Accreditation Consultants in India",
    "NABH Consultancy for Hospitals",
    "NABH Consultants in Mumbai",
    "NABH HCO Accreditation",
    "NABH SHCO HOPE Scheme",
  ],
});

const NABH_FAQS: FaqItem[] = [
  {
    question: "Which NABH accreditation programmes does ELLITE Consultancy support?",
    answer:
      "We support NABH HCO (50 beds and above), NABH SHCO (fewer than 50 beds, including pre-accreditation HOPE scheme and full accreditation), Dental Clinics, Eye Clinics, NABH AYUSH Accreditation, and NABH Wellness Centre Accreditation.",
  },
  {
    question: "What does ELLITE cover from start to finish during NABH preparation?",
    answer:
      "We guide your team across three structured stages: Stage I (gap analysis, statutory review, awareness sessions, tailored manuals/SOPs/consents/checklists), Stage II (corrective actions, staff training, safety drills, outsourced MOUs), and Stage III (KPI monitoring, internal & clinical audits, QIPs, pre-audit readiness, and NABH portal submission).",
  },
  {
    question: "How does NABH accreditation help with cashless insurance and CGHS panels?",
    answer:
      "IRDA mandates that healthcare establishments empanelled with insurers provide cashless services aligned with NABH Entry Level standards. Achieving pre-accreditation or full NABH accreditation directly strengthens insurer and CGHS empanelment eligibility.",
  },
  {
    question: "What happens after our hospital receives NABH accreditation?",
    answer:
      "Hospitals can continue with ELLITE Consultancy's Outsourced Quality Department to sustain KPI monitoring, internal audits, QIPs, and surveillance assessment readiness throughout the accreditation cycle.",
  },
];

export default function NabhAccreditationPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: NABH_FAQS.map((item) => ({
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
            name: "NABH Accreditation Consultancy",
            description:
              "End-to-end NABH accreditation consultancy for hospitals (HCO and SHCO/HOPE), dental clinics, eye clinics, AYUSH hospitals, and wellness centres across India.",
            path: "/nabh-accreditation-consultancy",
            serviceType: "NABH Accreditation Consultancy",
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
                name: "NABH Accreditation Consultancy",
                path: "/nabh-accreditation-consultancy",
              },
            ]}
          />

          <div className="max-w-3xl">
            <span className="inline-block rounded bg-navy px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
              Primary Offering
            </span>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              NABH Accreditation Consultancy for Hospitals &amp; Healthcare Centres
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Practical, implementation-driven accreditation advisory for hospitals, nursing homes, and speciality centres across India—turning NABH standards into reliable bedside practice and seamless empanelment readiness.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/contact-us?service=NABH+Accreditation+Consultancy#consultation-form"
                className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
              >
                <span>Request NABH Gap Assessment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/nabh-documentation-implementation"
                className="inline-flex items-center gap-2 rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
              >
                <span>Documentation &amp; SOP Scope</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation Pathways */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            NABH Accreditation Pathways We Support
          </h2>
          <p className="mt-2 max-w-2xl text-base text-ink-muted">
            Tailored guidance aligned to your bed capacity, clinical specialities, and statutory profile.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div id="hco" className="rounded-xl border border-sage-border bg-offwhite p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                50 Beds &amp; Above
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold text-navy">
                NABH Accreditation – HCO
              </h3>
              <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                Pre-accreditation and full NABH accreditation support for multi-specialty and tertiary care hospitals with 50 beds and above—covering clinical departments, ICU, OT, emergency, pharmacy, CSSD, and facility safety.
              </p>
            </div>

            <div id="shco" className="rounded-xl border border-sage-border bg-offwhite p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Fewer Than 50 Beds
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold text-navy">
                NABH Accreditation – SHCO (HOPE)
              </h3>
              <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                Pre-accreditation (HOPE scheme / Entry Level) and full NABH accreditation support designed specifically for smaller hospitals and nursing homes seeking quality compliance and insurer cashless readiness.
              </p>
            </div>

            <div id="speciality" className="rounded-xl border border-sage-border bg-offwhite p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Speciality &amp; Preventive Care
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold text-navy">
                Dental, Eye, AYUSH &amp; Wellness
              </h3>
              <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                Dedicated accreditation advisory tailored to Dental Clinics, Eye Clinics, AYUSH Hospitals &amp; facilities, and Wellness &amp; Preventive Healthcare Centres.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Why Accreditation Matters */}
      <section className="bg-sage/40 border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Benefits of NABH Accreditation for Your Hospital
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_ACCREDITATION_MATTERS.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-sage-border bg-white p-5"
              >
                <ShieldCheck className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Stage Process & 8 Chapters */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Three-Stage NABH Implementation Process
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

          <div className="mt-10 rounded-xl border border-sage-border bg-sage/50 p-6 sm:p-8">
            <h3 className="font-heading text-lg font-bold text-navy">
              Core NABH Standard Areas Implemented
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
              <Link
                href="/staff-training"
                className="text-navy hover:text-gold-dark"
              >
                Explore Staff Training &amp; Mock Drills &rarr;
              </Link>
              <Link
                href="/outsourced-quality-department"
                className="text-navy hover:text-gold-dark"
              >
                Sustain Compliance via Outsourced Quality Department &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <FaqSection faqs={NABH_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Ready to Begin Your Hospital's NABH Accreditation Journey?"
        description="Schedule a baseline assessment with Dr Aejaz Khan and our Quality & ICN team to map gaps, statutory readiness, and realistic milestones."
        primaryHref="/contact-us?service=NABH+Accreditation+Consultancy#consultation-form"
      />
    </>
  );
}
