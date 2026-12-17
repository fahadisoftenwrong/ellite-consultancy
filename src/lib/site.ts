export const SITE_CONFIG = {
  name: "ELLITE Consultancy",
  legalName: "ELLITE Consultancy – Hospital Division",
  tagline: "Enhancing Quality. Ensuring Compliance. Driving Excellence.",
  subTagline: "Healthcare Quality & Accreditation Partner",
  quote:
    "We don't just prepare hospitals for accreditation; we help them build systems that sustain quality beyond accreditation.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.elliteconsultancy.com",
  consultant: {
    name: "Dr Aejaz Khan",
    role: "Healthcare Quality & Accreditation Consultant",
  },
  contact: {
    primaryPhone: "+91-9004352117",
    primaryPhoneDisplay: "+91 90043 52117",
    secondaryPhone: "+91-8655984723",
    secondaryPhoneDisplay: "+91 86559 84723",
    whatsappNumber: "919004352117",
    email: "elliteconkhan@gmail.com",
    addressLine1: "Elite Clinic, Indira Nagar, Marol",
    addressLine2: "Andheri (E), Mumbai – 400 059",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400059",
    country: "IN",
  },
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
    bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Dr Aejaz Khan / ELLITE Consultancy, I would like to enquire about NABH Accreditation and Hospital Quality Management consultancy.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}
