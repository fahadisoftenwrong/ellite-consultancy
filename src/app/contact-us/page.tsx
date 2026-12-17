import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationForm } from "@/components/ConsultationForm";
import { ConsultationFormWithQuery } from "@/components/ConsultationFormWithQuery";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Book a Hospital Quality & NABH Consultation",
  description:
    "Contact ELLITE Consultancy (Dr Aejaz Khan) in Andheri East, Mumbai for NABH Accreditation Consultancy, Outsourced Quality Department, Hospital Quality Management, and Staff Training across India.",
  path: "/contact-us",
  keywords: [
    "Contact ELLITE Consultancy",
    "NABH Consultants Mumbai Contact",
    "Dr Aejaz Khan NABH Consultant",
    "Hospital Quality Consultation India",
  ],
});

export default function ContactUsPage() {
  return (
    <>
      <section className="border-b border-sage-border bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact-us" },
            ]}
          />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Hospital Consultation Desk
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Connect With ELLITE Consultancy
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Discuss your hospital&apos;s NABH accreditation roadmap, Outsourced Quality Department model, CGHS &amp; cashless empanelment, or staff training requirements directly with our consultancy team.
            </p>
          </div>
        </div>
      </section>

      <section id="consultation-form" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Direct Contact Details */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-sage-border bg-navy p-6 sm:p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {SITE_CONFIG.legalName}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold">
                  {SITE_CONFIG.consultant.name}
                </h2>
                <p className="text-sm text-sage/85">
                  {SITE_CONFIG.consultant.role}
                </p>

                <div className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm text-sage/90">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <address className="not-italic leading-relaxed">
                      {SITE_CONFIG.contact.addressLine1}
                      <br />
                      {SITE_CONFIG.contact.addressLine2}
                    </address>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <a
                        href={`tel:${SITE_CONFIG.contact.primaryPhone.replace(/[^+\d]/g, "")}`}
                        className="block font-semibold text-white hover:text-gold transition-colors"
                      >
                        {SITE_CONFIG.contact.primaryPhoneDisplay}
                      </a>
                      <a
                        href={`tel:${SITE_CONFIG.contact.secondaryPhone.replace(/[^+\d]/g, "")}`}
                        className="block text-sage/85 hover:text-gold transition-colors"
                      >
                        +91 {SITE_CONFIG.contact.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-gold shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="font-medium text-white hover:text-gold transition-colors break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-white transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-sage-border bg-sage/45 p-6 text-sm text-ink-muted space-y-2.5">
                <div className="flex items-center gap-2 font-heading font-bold text-navy">
                  <ShieldCheck className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span>Enquiry &amp; Privacy Guidelines</span>
                </div>
                <p>
                  We serve hospitals, nursing homes, clinics, diagnostic laboratories, and AYUSH/wellness centres across Mumbai, Maharashtra, and pan-India.
                </p>
                <p>
                  Please share institutional and operational details only. Do not submit patient medical records, diagnostic reports, or personal health data through this enquiry form.
                </p>
              </div>
            </aside>

            {/* Consultation Form */}
            <div className="lg:col-span-7">
              <Suspense fallback={<ConsultationForm />}>
                <ConsultationFormWithQuery />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
