import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, ClipboardCheck, ShieldAlert, TrendingUp } from "lucide-react";
import { buildPageMetadata, getServiceSchema } from "@/lib/seo";
import type { FaqItem } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Outsourced Quality Department for Hospitals in India",
  description:
    "Partner with ELLITE Consultancy's Outsourced Quality Department: experienced Quality Professionals and Infection Control Nurses (ICNs) managing hospital audits, KPIs, QIPs, and continuous NABH readiness.",
  path: "/outsourced-quality-department",
  keywords: [
    "Outsourced Quality Department for Hospitals",
    "Hospital Quality Management Services",
    "NABH Post Accreditation Maintenance",
    "Infection Control Nurse Consultancy India",
  ],
});

const OUTSOURCED_FAQS: FaqItem[] = [
  {
    question: "Who benefits most from an Outsourced Quality Department?",
    answer:
      "Hospitals and nursing homes that want structured, uninterrupted quality governance, infection control surveillance, and NABH compliance without the recurring difficulty of recruiting, training, and retaining a dedicated full-time internal quality team.",
  },
  {
    question: "What activities does ELLITE's Outsourced Quality team manage?",
    answer:
      "Our Quality Professionals and Infection Control Nurses (ICNs) conduct scheduled internal audits, clinical audit monitoring, KPI selection and tracking, Quality Improvement Programmes (QIPs), infection control rounds, safety code drills, and documentation updates.",
  },
  {
    question: "Does an outsourced quality model work alongside our existing Medical Superintendent and Nursing Matron?",
    answer:
      "Yes. Our model is collaborative—we work directly with hospital management, doctors, nursing leadership, and support departments to establish accountability while relieving clinical leads of administrative audit burden.",
  },
  {
    question: "Can this service help us prepare for NABH surveillance or renewal assessments?",
    answer:
      "Yes. Continuous monthly monitoring keeps clinical records, statutory trackers, training logs, and indicators consistently audit-ready so surveillance and renewal assessments require zero last-minute scrambling.",
  },
];

export default function OutsourcedQualityPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: OUTSOURCED_FAQS.map((item) => ({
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
            name: "Outsourced Quality Department for Hospitals",
            description:
              "Dedicated outsourced hospital quality management and infection control department delivered by experienced Quality Professionals and Infection Control Nurses (ICNs).",
            path: "/outsourced-quality-department",
            serviceType: "Outsourced Hospital Quality Department",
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
                name: "Outsourced Quality Department",
                path: "/outsourced-quality-department",
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded bg-navy px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                Primary Offering
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Outsourced Quality Department for Hospitals
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                Sustain NABH standards, infection control vigilance, and clinical audit discipline year-round with ELLITE Consultancy&apos;s experienced Quality Professionals and Infection Control Nurses (ICNs).
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href="/contact-us?service=Outsourced+Quality+Department#consultation-form"
                  className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
                >
                  <span>Enquire About Outsourced Quality</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/hospital-quality-management"
                  className="inline-flex items-center gap-2 rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
                >
                  <span>Quality Management Scope</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-sage-border bg-white shadow-sm">
                <Image
                  src="/images/quality-department.jpg"
                  alt="Outsourced hospital quality lead and Infection Control Nurse verifying patient safety protocols"
                  width={960}
                  height={720}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Hospitals Outsource Quality */}
      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Why Continuous Quality Governance Matters Beyond Accreditation
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Achieving accreditation is only the milestone; sustaining patient safety, clinical documentation accuracy, and infection prevention every day is what protects patients, preserves insurer empanelment, and passes surveillance audits effortlessly.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <ClipboardCheck className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Consistent Internal &amp; Clinical Audits
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Structured monthly audits across patient records, consent completeness, medication charts, OT/ICU registers, and departmental SOP compliance.
              </p>
            </div>
            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <ShieldAlert className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Dedicated ICN Oversight
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Hands-on Infection Control Nurse guidance covering hand hygiene audits, biomedical waste segregation, CSSD practices, and hospital-acquired infection prevention.
              </p>
            </div>
            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <TrendingUp className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                KPI &amp; QIP Accountability
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Selection, tracking, and management review of key performance indicators alongside Quality Improvement Programmes (QIPs) and corrective action follow-through.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation & Deliverables */}
      <section className="bg-sage/40 border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-2xl font-bold text-navy">
                How Our Outsourced Quality Retainer Operates
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                We tailor visit frequency, audit scope, and reporting cadence to your hospital&apos;s bed strength and clinical complexity—delivering full quality-department capability at a predictable, cost-effective monthly structure.
              </p>
              <div className="mt-6 flex flex-col gap-2 text-sm font-semibold">
                <Link href="/nabh-accreditation-consultancy" className="text-navy hover:text-gold-dark">
                  Need initial NABH Accreditation first? &rarr;
                </Link>
                <Link href="/staff-training" className="text-navy hover:text-gold-dark">
                  View Hospital Staff Training Modules &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-sage-border bg-white p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-navy">
                Monthly &amp; Quarterly Scope of Work
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 text-sm text-ink">
                {[
                  "Baseline quality & statutory compliance calendar tracking",
                  "Scheduled internal audits & corrective action closure",
                  "Clinical audit monitoring & medical record review",
                  "Hospital Infection Control (HIC) rounds & surveillance",
                  "KPI compilation, trend review & management dashboarding",
                  "Quality Improvement Programme (QIP) facilitation",
                  "Staff refresher training & emergency safety code mock drills",
                  "Pre-surveillance & renewal assessment readiness checks",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <FaqSection faqs={OUTSOURCED_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Establish a Reliable Quality Department Without Fixed Overhead"
        description="Speak with ELLITE Consultancy to design an Outsourced Quality & Infection Control retainer tailored to your hospital."
        primaryHref="/contact-us?service=Outsourced+Quality+Department#consultation-form"
      />
    </>
  );
}
