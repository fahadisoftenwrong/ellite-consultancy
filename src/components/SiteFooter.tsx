import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-sage border-t border-navy-light">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block" aria-label="ELLITE Consultancy Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-sage/85 leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs text-sage/70 leading-relaxed border-l-2 border-gold pl-3 italic">
              &ldquo;{SITE_CONFIG.quote}&rdquo;
            </p>
          </div>

          {/* Core Services */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Core Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/nabh-accreditation-consultancy"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  NABH Accreditation Consultancy
                </Link>
              </li>
              <li>
                <Link
                  href="/outsourced-quality-department"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  Outsourced Quality Department
                </Link>
              </li>
              <li>
                <Link
                  href="/hospital-quality-management"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  Hospital Quality Management
                </Link>
              </li>
              <li>
                <Link
                  href="/nabh-documentation-implementation"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  NABH Documentation &amp; Implementation
                </Link>
              </li>
              <li>
                <Link
                  href="/staff-training"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  Hospital Staff Training
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  All Accreditation &amp; Empanelment Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Resources */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Firm &amp; Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about-us"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  About ELLITE Consultancy
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  Resources &amp; Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  Contact &amp; Consultation Enquiry
                </Link>
              </li>
              <li>
                <Link
                  href="/nabh-accreditation-consultancy#hco"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  NABH HCO &amp; SHCO (HOPE)
                </Link>
              </li>
              <li>
                <Link
                  href="/hospital-quality-management#nabl"
                  className="text-sage/85 hover:text-white transition-colors"
                >
                  NABL (ISO 15189) &amp; CGHS Empanelment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Hospital Division
            </h2>
            <div className="mt-4 space-y-3 text-sm text-sage/85">
              <div>
                <p className="font-semibold text-white">
                  {SITE_CONFIG.consultant.name}
                </p>
                <p className="text-xs text-sage/75">
                  {SITE_CONFIG.consultant.role}
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {SITE_CONFIG.contact.addressLine1}
                  <br />
                  {SITE_CONFIG.contact.addressLine2}
                </address>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={`tel:${SITE_CONFIG.contact.primaryPhone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.primaryPhoneDisplay}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.contact.secondaryPhone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    +91 {SITE_CONFIG.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-gold/50 px-3.5 py-2 text-xs font-semibold text-gold hover:bg-gold hover:text-navy transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-sage/70">
          <p>
            &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Consultancy enquiries only — please do not submit patient medical records or clinical case data via website forms.
          </p>
        </div>
      </div>
    </footer>
  );
}
