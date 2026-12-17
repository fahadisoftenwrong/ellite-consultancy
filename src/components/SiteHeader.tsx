"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/lib/site";

const SERVICE_LINKS = [
  {
    label: "All Consultancy Services",
    href: "/services",
    description: "Complete accreditation & empanelment overview",
  },
  {
    label: "NABH Accreditation Consultancy",
    href: "/nabh-accreditation-consultancy",
    description: "HCO (50+ beds), SHCO (<50 beds / HOPE), Dental, Eye & AYUSH",
  },
  {
    label: "Outsourced Quality Department",
    href: "/outsourced-quality-department",
    description: "Dedicated Quality Professionals & ICNs for ongoing compliance",
  },
  {
    label: "Hospital Quality Management",
    href: "/hospital-quality-management",
    description: "Clinical governance, NABL (ISO 15189), CGHS & MVTF",
  },
  {
    label: "NABH Documentation & Implementation",
    href: "/nabh-documentation-implementation",
    description: "Consents, manuals, SOPs, checklists, legal compliance & MOUs",
  },
  {
    label: "Staff Training",
    href: "/staff-training",
    description: "Quality improvement, infection control, safety codes & mock drills",
  },
];

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Outsourced Quality", href: "/outsourced-quality-department" },
  { label: "Resources", href: "/resources" },
  { label: "Contact Us", href: "/contact-us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isServiceActive =
    pathname === "/services" ||
    pathname === "/nabh-accreditation-consultancy" ||
    pathname === "/hospital-quality-management" ||
    pathname === "/nabh-documentation-implementation" ||
    pathname === "/staff-training";

  return (
    <header className="sticky top-0 z-50 border-b border-sage-border bg-offwhite/95 backdrop-blur-sm">
      {/* Subtle top utility bar */}
      <div className="bg-navy text-sage text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="hidden sm:block tracking-wide text-sage/90">
            Hospital Division &middot; Mumbai &amp; Pan-India Healthcare Quality Advisory
          </p>
          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4">
            <a
              href={`tel:${SITE_CONFIG.contact.primaryPhone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-gold hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.primaryPhoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-sage/40">|</span>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="hidden md:inline text-sage/90 hover:text-white transition-colors"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus-visible:outline-gold rounded-sm"
          aria-label="ELLITE Consultancy Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              pathname === "/"
                ? "text-navy font-semibold"
                : "text-ink-muted hover:text-navy"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about-us"
            className={`text-sm font-medium transition-colors ${
              pathname === "/about-us"
                ? "text-navy font-semibold"
                : "text-ink-muted hover:text-navy"
            }`}
          >
            About Us
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-1 ${
                isServiceActive
                  ? "text-navy font-semibold"
                  : "text-ink-muted hover:text-navy"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-[24rem]">
                <div className="rounded-lg border border-sage-border bg-white p-2 shadow-lg">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className={`block rounded-md px-3.5 py-2.5 transition-colors ${
                        pathname === item.href
                          ? "bg-sage text-navy"
                          : "hover:bg-sage/60 text-ink"
                      }`}
                    >
                      <div className="text-sm font-semibold text-navy">
                        {item.label}
                      </div>
                      <div className="text-xs text-ink-muted mt-0.5">
                        {item.description}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_ITEMS.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href ||
                (item.href === "/resources" && pathname.startsWith("/resources/"))
                  ? "text-navy font-semibold"
                  : "text-ink-muted hover:text-navy"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact-us#consultation-form"
            className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-light transition-colors"
          >
            Book Consultation
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center rounded-md border border-sage-border p-2 text-navy hover:bg-sage transition-colors"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-sage-border bg-white px-4 py-4 space-y-1"
        >
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block rounded-md px-3 py-2.5 text-sm font-medium text-navy hover:bg-sage"
          >
            Home
          </Link>
          <Link
            href="/about-us"
            onClick={() => setMobileOpen(false)}
            className="block rounded-md px-3 py-2.5 text-sm font-medium text-navy hover:bg-sage"
          >
            About Us
          </Link>
          <div className="pt-1 pb-1">
            <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Consultancy Services
            </div>
            <div className="space-y-1 pl-2 border-l-2 border-sage ml-3">
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm text-ink hover:bg-sage hover:text-navy"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/resources"
            onClick={() => setMobileOpen(false)}
            className="block rounded-md px-3 py-2.5 text-sm font-medium text-navy hover:bg-sage"
          >
            Resources &amp; Insights
          </Link>
          <Link
            href="/contact-us"
            onClick={() => setMobileOpen(false)}
            className="block rounded-md px-3 py-2.5 text-sm font-medium text-navy hover:bg-sage"
          >
            Contact Us
          </Link>
          <div className="pt-3">
            <Link
              href="/contact-us#consultation-form"
              onClick={() => setMobileOpen(false)}
              className="block w-full rounded-md bg-navy px-4 py-3 text-center text-sm font-semibold text-white hover:bg-navy-light"
            >
              Book Hospital Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
