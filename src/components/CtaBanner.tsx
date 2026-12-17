import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function CtaBanner({
  eyebrow = "Hospital Consultation",
  title = "Plan Your Accreditation & Quality Roadmap With Confidence",
  description = "Speak with Dr Aejaz Khan and the ELLITE Consultancy team for a structured gap assessment, realistic timeline, and transparent consultancy proposal tailored to your healthcare facility.",
  primaryLabel = "Request a Consultation",
  primaryHref = "/contact-us#consultation-form",
}: CtaBannerProps) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {eyebrow}
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base text-sage/85 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-white transition-colors"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-sage/30 px-5 py-3.5 text-sm font-semibold text-white hover:border-gold hover:text-gold transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
