import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileText, FolderCheck, Scale } from "lucide-react";
import { buildPageMetadata, getServiceSchema } from "@/lib/seo";
import type { FaqItem } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "NABH Documentation and Implementation for Hospitals",
  description:
    "Customised NABH consents, manuals, SOPs, forms, checklists, statutory compliance matrices, outsourced MOUs, and department-wise implementation across Mumbai and India.",
  path: "/nabh-documentation-implementation",
  keywords: [
    "NABH Documentation and Training",
    "NABH SOPs and Manuals for Hospitals",
    "Hospital Consents Checklists NABH",
    "NABH Implementation Consultants India",
  ],
});

const DOC_FAQS: FaqItem[] = [
  {
    question: "Why does ELLITE customise documentation instead of providing generic templates?",
    answer:
      "Generic templates often clash with a hospital's actual infrastructure, bed count, staffing, and service scope. During assessments, NABH assessors verify that written SOPs match real floor practices. We tailor consents, manuals, SOPs, and forms so your clinical teams can actually follow them.",
  },
  {
    question: "What documents are included in your NABH documentation scope?",
    answer:
      "We structure hospital informed consents, quality and departmental manuals, Standard Operating Procedures (SOPs), clinical forms, nursing and facility checklists, statutory compliance trackers, and MOUs with outsourced service providers.",
  },
  {
    question: "How do you ensure documentation turns into daily clinical implementation?",
    answer:
      "Documentation in Stage I is immediately followed by Stage II corrective actions, role-specific training, mock drills, and Stage III internal audits so every department—from nursing and pharmacy to facility safety—practices what is documented.",
  },
];

export default function NabhDocumentationPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DOC_FAQS.map((item) => ({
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
            name: "NABH Documentation and Implementation",
            description:
              "Organisation-specific hospital consents, manuals, SOPs, forms, checklists, legal compliance alignment, outsourced MOUs, and on-floor implementation.",
            path: "/nabh-documentation-implementation",
            serviceType: "NABH Documentation & Implementation Consulting",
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
                name: "NABH Documentation & Implementation",
                path: "/nabh-documentation-implementation",
              },
            ]}
          />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Systems &amp; Clinical Records
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              NABH Documentation &amp; Practical Hospital Implementation
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Complete, well-organised consents, manuals, SOPs, forms, checklists, and statutory records—built around your hospital&apos;s real clinical workflows rather than shelf-only paperwork.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/contact-us?service=NABH+Documentation+%26+Implementation#consultation-form"
                className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
              >
                <span>Request Documentation Review</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/staff-training"
                className="inline-flex items-center gap-2 rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
              >
                <span>Staff Training &amp; Mock Drills</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            What Good Hospital Documentation Covers
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <FileText className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Manuals, SOPs &amp; Consents
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Organisation-specific quality manuals, departmental Standard Operating Procedures (SOPs), and legally aligned patient consent forms structured for everyday clinical clarity.
              </p>
            </div>
            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <FolderCheck className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Forms, Checklists &amp; Records
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Practical ward, ICU, OT, pharmacy, infection control, and facility safety checklists designed so nursing and support staff complete records accurately without duplication.
              </p>
            </div>
            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <Scale className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Statutory Compliance &amp; MOUs
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Statutory compliance review and gap closure, paired with compliant Memoranda of Understanding (MOUs) with outsourced service providers.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-sage-border bg-sage/45 p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-navy">
              From Document Preparation to Floor Implementation
            </h3>
            <p className="mt-2 text-sm sm:text-base text-ink-muted max-w-3xl">
              Our consultants do not hand over a folder and walk away. We guide department heads and nursing supervisors through every corrective action:
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-ink">
              {[
                "Initial gap analysis & self-assessment against NABH standard requirements",
                "Statutory & legal compliance review with corrective tracking",
                "Customisation of clinical, nursing, medication & facility SOPs",
                "Alignment of MOUs with outsourced lab, imaging, housekeeping & laundry partners",
                "Hands-on awareness sessions for doctors, nurses & administrators",
                "Internal auditing & clinical record verification prior to NABH application",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
              <Link href="/nabh-accreditation-consultancy" className="text-navy hover:text-gold-dark">
                View Full NABH Accreditation Roadmap &rarr;
              </Link>
              <Link href="/outsourced-quality-department" className="text-navy hover:text-gold-dark">
                Maintain Documentation via Outsourced Quality Department &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <FaqSection faqs={DOC_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Build Audit-Ready Hospital Documentation That Teams Actually Use"
        description="Connect with ELLITE Consultancy for practical, legally compliant NABH documentation and departmental implementation."
        primaryHref="/contact-us?service=NABH+Documentation+%26+Implementation#consultation-form"
      />
    </>
  );
}
