"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site";

const SERVICE_OPTIONS = [
  "NABH Accreditation Consultancy (HCO / SHCO)",
  "Outsourced Quality Department",
  "CGHS & Cashless / IRDA Empanelment",
  "NABH Documentation & Implementation",
  "Hospital Quality Management & Audits",
  "Hospital Staff Training & Mock Drills",
  "NABL – Medical Laboratories (ISO 15189)",
  "Dental / Eye / AYUSH / Wellness Accreditation",
  "MVTF Empanelment",
];

const FACILITY_TYPES = [
  "Multi-Specialty Hospital (50+ Beds – HCO)",
  "Hospital / Nursing Home (<50 Beds – SHCO / HOPE)",
  "Diagnostic / Pathology Laboratory",
  "Dental Clinic / Centre",
  "Eye Clinic / Centre",
  "AYUSH Hospital / Facility",
  "Wellness / Preventive Care Centre",
  "Medical Value Travel Facility",
];

interface ConsultationFormProps {
  defaultService?: string;
  compact?: boolean;
}

export function ConsultationForm({
  defaultService = "NABH Accreditation Consultancy (HCO / SHCO)",
  compact = false,
}: ConsultationFormProps) {
  const matchedService =
    SERVICE_OPTIONS.find(
      (opt) =>
        opt.toLowerCase() === defaultService.toLowerCase() ||
        opt.toLowerCase().includes(defaultService.toLowerCase())
    ) || SERVICE_OPTIONS[0];

  const [formState, setFormState] = useState({
    fullName: "",
    role: "",
    organisationName: "",
    facilityType: FACILITY_TYPES[0],
    city: "",
    phone: "",
    email: "",
    service: matchedService,
    message: "",
    companyWebsite: "", // honeypot anti-spam field
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function validateClient(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (formState.fullName.trim().length < 2) {
      errors.fullName = "Please enter your name.";
    }
    if (formState.organisationName.trim().length < 2) {
      errors.organisationName = "Please enter your hospital or healthcare organisation name.";
    }
    if (!/^[+\d\s()-]{8,18}$/.test(formState.phone.trim())) {
      errors.phone = "Please enter a valid contact phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (formState.city.trim().length < 2) {
      errors.city = "Please enter your city / location.";
    }
    return errors;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message ||
            "We could not submit your enquiry right now. Please call +91 90043 52117 or email elliteconkhan@gmail.com."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you. Your consultation request has been received by ELLITE Consultancy. Our team will contact you shortly."
      );
      setFormState((prev) => ({
        ...prev,
        fullName: "",
        role: "",
        organisationName: "",
        city: "",
        phone: "",
        email: "",
        message: "",
        companyWebsite: "",
      }));
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your enquiry. Please reach us directly on +91 90043 52117 or via WhatsApp."
      );
    }
  }

  const whatsAppPreviewMsg = `Hello ELLITE Consultancy, I am ${
    formState.fullName || "[Name]"
  } from ${formState.organisationName || "[Hospital/Organisation]"} (${
    formState.city || "[City]"
  }). I would like a consultation regarding ${formState.service}.`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-sage-border bg-white p-6 sm:p-8 shadow-sm"
    >
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formState.companyWebsite}
          onChange={(e) =>
            setFormState((s) => ({ ...s, companyWebsite: e.target.value }))
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-navy"
          >
            Your Name <span className="text-red-700">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="e.g. Dr. Rajesh Sharma"
            value={formState.fullName}
            onChange={(e) =>
              setFormState((s) => ({ ...s, fullName: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:bg-white focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="role" className="block text-sm font-medium text-navy">
            Designation / Role
          </label>
          <input
            id="role"
            name="role"
            type="text"
            placeholder="e.g. Hospital Director / Medical Superintendent"
            value={formState.role}
            onChange={(e) =>
              setFormState((s) => ({ ...s, role: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="organisationName"
            className="block text-sm font-medium text-navy"
          >
            Hospital / Organisation Name <span className="text-red-700">*</span>
          </label>
          <input
            id="organisationName"
            name="organisationName"
            type="text"
            required
            placeholder="e.g. City Care Multi-Specialty Hospital"
            value={formState.organisationName}
            onChange={(e) =>
              setFormState((s) => ({ ...s, organisationName: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:bg-white focus:outline-none"
          />
          {fieldErrors.organisationName && (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.organisationName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="facilityType"
            className="block text-sm font-medium text-navy"
          >
            Facility Category
          </label>
          <select
            id="facilityType"
            name="facilityType"
            value={formState.facilityType}
            onChange={(e) =>
              setFormState((s) => ({ ...s, facilityType: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none"
          >
            {FACILITY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-navy"
          >
            Phone / WhatsApp Number <span className="text-red-700">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="e.g. +91 98XXXXXXXX"
            value={formState.phone}
            onChange={(e) =>
              setFormState((s) => ({ ...s, phone: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:bg-white focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-navy"
          >
            Official Email <span className="text-red-700">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="e.g. director@hospital.org"
            value={formState.email}
            onChange={(e) =>
              setFormState((s) => ({ ...s, email: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:bg-white focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium text-navy">
            City &amp; State <span className="text-red-700">*</span>
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            placeholder="e.g. Mumbai, Maharashtra"
            value={formState.city}
            onChange={(e) =>
              setFormState((s) => ({ ...s, city: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:bg-white focus:outline-none"
          />
          {fieldErrors.city && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.city}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-sm font-medium text-navy"
          >
            Primary Service Required
          </label>
          <select
            id="service"
            name="service"
            value={formState.service}
            onChange={(e) =>
              setFormState((s) => ({ ...s, service: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {!compact && (
          <div className="sm:col-span-2">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-navy"
            >
              Project Brief / Accreditation Stage
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Share your hospital bed capacity, current accreditation status, or specific support required (e.g., initial gap analysis, SOPs, outsourced quality team, or staff training)."
              value={formState.message}
              onChange={(e) =>
                setFormState((s) => ({ ...s, message: e.target.value }))
              }
              className="mt-1.5 w-full rounded-md border border-sage-border bg-offwhite px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
        )}
      </div>

      <p className="mt-4 text-xs text-ink-muted">
        Privacy notice: For hospital and corporate consultation enquiries only. Do not share patient medical records or clinical identifiers in this form.
      </p>

      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-light disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>
            {status === "submitting"
              ? "Submitting Enquiry..."
              : "Submit Consultation Request"}
          </span>
        </button>

        <a
          href={getWhatsAppUrl(whatsAppPreviewMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-sage-border bg-sage/50 px-5 py-3 text-sm font-semibold text-navy hover:bg-sage transition-colors"
        >
          <MessageSquare className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          <span>Enquire via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
