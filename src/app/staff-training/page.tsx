import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Flame, GraduationCap, HeartPulse, ShieldAlert } from "lucide-react";
import { buildPageMetadata, getServiceSchema } from "@/lib/seo";
import type { FaqItem } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Hospital Staff Training, Infection Control & Safety Code Mock Drills",
  description:
    "Practical NABH hospital staff training for management, doctors, nurses, and support staff: quality improvement, hospital infection control (HIC), safety codes, and live mock drills.",
  path: "/staff-training",
  keywords: [
    "Hospital Staff Training NABH",
    "Hospital Infection Control Training",
    "NABH Safety Codes Mock Drills",
    "NABH Documentation and Training",
  ],
});

const TRAINING_FAQS: FaqItem[] = [
  {
    question: "Who should attend ELLITE Consultancy's hospital training sessions?",
    answer:
      "We conduct role-appropriate sessions for hospital management, medical professionals (doctors and RMOs), nursing teams, allied healthcare staff, and support/housekeeping personnel so every team understands its accountability under NABH standards.",
  },
  {
    question: "What topics are covered under Hospital Staff Training?",
    answer:
      "Training covers awareness of NABH standards, quality improvement principles, hospital infection prevention and control (HIC), biomedical waste management, patient rights and safety, medication safety, emergency safety codes, and live mock drills.",
  },
  {
    question: "Why are live mock drills essential before an NABH assessment?",
    answer:
      "Assessors regularly test staff readiness on emergency codes and infection control protocols during floor visits. Live mock drills build confidence, expose workflow bottlenecks early, and turn written emergency SOPs into reliable team response.",
  },
];

export default function StaffTrainingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TRAINING_FAQS.map((item) => ({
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
            name: "Hospital Staff Training & Safety Code Mock Drills",
            description:
              "Practical training for hospital management, doctors, nurses, and support staff on quality improvement, hospital infection control, safety codes, and mock drills.",
            path: "/staff-training",
            serviceType: "Healthcare Staff Quality & Safety Training",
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
              { name: "Staff Training", path: "/staff-training" },
            ]}
          />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Capacity Building &amp; Safety Culture
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Hospital Staff Training, Infection Control &amp; Safety Code Drills
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Practical, hands-on training led by experienced Quality Professionals and Infection Control Nurses (ICNs)—empowering management, doctors, nurses, and support teams to uphold NABH standards daily.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/contact-us?service=Hospital+Staff+Training+%26+Mock+Drills#consultation-form"
                className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
              >
                <span>Schedule Staff Training</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/nabh-accreditation-consultancy"
                className="inline-flex items-center gap-2 rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
              >
                <span>NABH Accreditation Consultancy</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            Core Hospital Training Modules
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <GraduationCap className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                NABH Awareness &amp; Quality Improvement
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Structured orientation on NABH chapters, clinical documentation responsibilities, incident reporting, and continuous quality improvement for leadership and staff.
              </p>
            </div>

            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <ShieldAlert className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Hospital Infection Control (HIC)
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                ICN-led training on WHO hand hygiene moments, PPE usage, biomedical waste segregation, needle-stick injury protocols, and OT/ICU/CSSD infection prevention.
              </p>
            </div>

            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <Flame className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Emergency Safety Codes
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Clear team role clarity and escalation drills for Code Blue, Code Red, Code Pink, hazardous spill management, and disaster evacuation preparedness.
              </p>
            </div>

            <div className="rounded-xl border border-sage-border bg-offwhite p-6">
              <HeartPulse className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Patient Safety &amp; Medication Care
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                High-alert and LASA medication safety, patient identification, surgical safety checklists, fall prevention, and patient rights &amp; grievance communication.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-sage-border bg-sage/45 p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-navy">
              Built for Busy Clinical Teams
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm text-ink">
              {[
                "Role-tailored sessions for management, doctors, nursing & support departments",
                "Live mock drills with structured debriefing and corrective coaching",
                "Training attendance logs & competency records aligned with NABH audit requirements",
                "Ongoing refresher modules available via our Outsourced Quality Department",
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
              <Link href="/nabh-documentation-implementation" className="text-navy hover:text-gold-dark">
                See Documentation &amp; Implementation &rarr;
              </Link>
              <Link href="/outsourced-quality-department" className="text-navy hover:text-gold-dark">
                Explore Outsourced Quality Department &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <FaqSection faqs={TRAINING_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Equip Your Doctors, Nurses & Support Staff for Confident Compliance"
        description="Book practical NABH quality, infection control, and emergency mock drill training for your healthcare team."
        primaryHref="/contact-us?service=Hospital+Staff+Training+%26+Mock+Drills#consultation-form"
      />
    </>
  );
}
