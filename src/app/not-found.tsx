import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8 text-center">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage text-navy">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
        Error 404
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-ink-muted">
        The consultancy page or resource you requested could not be located. You can return to the homepage or browse our core NABH and Hospital Quality Management services below.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Home</span>
        </Link>
        <Link
          href="/nabh-accreditation-consultancy"
          className="rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
        >
          NABH Accreditation
        </Link>
        <Link
          href="/outsourced-quality-department"
          className="rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
        >
          Outsourced Quality Department
        </Link>
        <Link
          href="/contact-us"
          className="rounded-md border border-sage-border bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
