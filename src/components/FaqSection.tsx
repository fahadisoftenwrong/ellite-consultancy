import React from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/services";

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
  className?: string;
}

export function FaqSection({
  title = "Frequently Asked Questions",
  subtitle = "Clear answers for hospital promoters, medical directors, and quality teams.",
  faqs,
  className = "",
}: FaqSectionProps) {
  return (
    <div className={className}>
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
          Clarifications
        </span>
        <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 text-base text-ink-muted">{subtitle}</p>
      </div>

      <div className="mt-8 divide-y divide-sage-border rounded-xl border border-sage-border bg-white">
        {faqs.map((faq) => (
          <details key={faq.question} className="group p-6">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-heading text-base font-semibold text-navy sm:text-lg">
              <span>{faq.question}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-gold-dark transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
