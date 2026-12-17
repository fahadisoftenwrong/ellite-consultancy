import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site";
import { ELLITE_STRENGTHS, THREE_STAGE_APPROACH } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Healthcare Quality & NABH Consultants in Mumbai & India",
  description:
    "Learn about ELLITE Consultancy, led by Dr Aejaz Khan with experienced Quality Professionals and Infection Control Nurses (ICNs) helping hospitals sustain NABH quality beyond accreditation.",
  path: "/about-us",
  keywords: [
    "ELLITE Consultancy",
    "Dr Aejaz Khan Healthcare Quality Consultant",
    "NABH Consultants in Mumbai",
    "Hospital Accreditation Advisory India",
  ],
});

export default function AboutUsPage() {
  return (
    <>
      <section className="border-b border-sage-border bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about-us" },
            ]}
          />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              About ELLITE Consultancy
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Strengthening Healthcare Organisations Through Practical Quality Systems
            </h1>
            <p className="mt-5 text-lg text-ink-muted leading-relaxed">
              &ldquo;{SITE_CONFIG.quote}&rdquo;
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-ink-muted">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Who We Are
              </h2>
              <p>
                ELLITE Consultancy is a dedicated healthcare quality and accreditation consultancy committed to strengthening healthcare organisations through structured quality management, regulatory compliance, and continuous improvement.
              </p>
              <p>
                We partner with hospitals, nursing homes, clinics, diagnostic laboratories, and speciality centres to support their journey towards NABH accreditation and healthcare empanelment. Our approach combines deep accreditation knowledge with practical hospital experience and a realistic understanding of the operational challenges faced by healthcare providers.
              </p>
              <p>
                Our team comprises experienced Quality Professionals and Infection Control Nurses (ICNs) with hands-on exposure to hospital quality management systems, infection prevention and control, patient safety initiatives, clinical documentation, and accreditation requirements.
              </p>

              <h2 className="pt-4 font-heading text-2xl font-bold text-navy">
                What We Do
              </h2>
              <p>
                At ELLITE Consultancy, we believe that quality should be reflected in actual clinical practices and patient care outcomes, rather than being limited to files and documentation. Our focus is on developing practical, sustainable, and organisation-specific quality systems that are understood, implemented, and consistently followed by healthcare teams.
              </p>
              <p>
                We provide end-to-end guidance throughout the accreditation journey—beginning with an initial assessment of existing practices and identification of compliance gaps, followed by documentation development, process implementation, staff training, internal audits, mock assessments, and support through the accreditation application submission process.
              </p>
              <p>
                Because healthcare organisations differ in infrastructure, resources, operational maturity, and accreditation readiness, our guidance is tailored to each institution with an emphasis on practical implementation, resource optimisation, and affordability.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-xl border border-sage-border bg-sage/30">
                <Image
                  src="/images/quality-department.jpg"
                  alt="ELLITE Consultancy quality professional and infection control nurse conducting clinical safety round"
                  width={960}
                  height={720}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="rounded-xl border border-sage-border bg-offwhite p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  <Stethoscope className="h-4 w-4" aria-hidden="true" />
                  <span>Leadership &amp; Practice Base</span>
                </div>
                <h3 className="mt-2 font-heading text-xl font-bold text-navy">
                  {SITE_CONFIG.consultant.name}
                </h3>
                <p className="text-sm text-ink-muted">
                  {SITE_CONFIG.consultant.role}
                </p>
                <div className="mt-4 flex items-start gap-2.5 text-sm text-ink-muted border-t border-sage-border pt-4">
                  <MapPin className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                  <span>
                    {SITE_CONFIG.legalName}
                    <br />
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment & Strengths */}
      <section className="bg-sage/40 border-b border-sage-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Our Commitment
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
              Transparent, Structured &amp; Sustainable Quality
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Our commitment extends beyond helping healthcare organisations achieve accreditation. We empower them to establish robust quality management systems, improve patient safety, strengthen infection control practices, enhance operational efficiency, and sustain compliance over time.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ELLITE_STRENGTHS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-sage-border bg-white p-6"
              >
                <ShieldCheck className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-sage-border bg-white p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-navy">
              How Our 3-Stage Methodology Keeps Teams Aligned
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {THREE_STAGE_APPROACH.map((stage) => (
                <div key={stage.stage} className="border-t-2 border-navy pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                    {stage.stage}
                  </p>
                  <h4 className="mt-1 font-heading text-lg font-bold text-navy">
                    {stage.title}
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                    {stage.items.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-navy mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-sage-border pt-5 text-sm font-semibold">
              <Link
                href="/nabh-accreditation-consultancy"
                className="inline-flex items-center gap-1.5 text-navy hover:text-gold-dark"
              >
                <span>NABH Accreditation Consultancy</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/outsourced-quality-department"
                className="inline-flex items-center gap-1.5 text-navy hover:text-gold-dark"
              >
                <span>Outsourced Quality Department</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
