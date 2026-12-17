export interface AccreditationServiceRow {
  service: string;
  applicableTo: string;
  coverage: string;
  href: string;
}

export interface CoreServiceCard {
  slug: string;
  title: string;
  shortTag: string;
  summary: string;
  highlights: string[];
  href: string;
  isPrimary?: boolean;
}

export interface ApproachStage {
  stage: string;
  title: string;
  summary: string;
  items: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CORE_SERVICES: CoreServiceCard[] = [
  {
    slug: "nabh-accreditation-consultancy",
    title: "NABH Accreditation Consultancy",
    shortTag: "Primary Offering",
    summary:
      "End-to-end accreditation guidance for HCO (50+ beds), SHCO (<50 beds / HOPE), Dental, Eye, AYUSH, Wellness Centres, and CGHS & cashless empanelment.",
    highlights: [
      "Gap analysis & statutory compliance review",
      "Organisation-specific SOPs, manuals & clinical records",
      "Pre-audit readiness & NABH portal application support",
    ],
    href: "/nabh-accreditation-consultancy",
    isPrimary: true,
  },
  {
    slug: "outsourced-quality-department",
    title: "Outsourced Quality Department",
    shortTag: "Primary Offering",
    summary:
      "A dedicated team of Quality Professionals and Infection Control Nurses (ICNs) managing continuous hospital compliance, KPIs, and clinical audits year-round.",
    highlights: [
      "Scheduled internal audits & clinical audit monitoring",
      "Ongoing infection control rounds & safety code drills",
      "Continuous KPI tracking & QIP implementation",
    ],
    href: "/outsourced-quality-department",
    isPrimary: true,
  },
  {
    slug: "hospital-quality-management",
    title: "Hospital Quality Management",
    shortTag: "Clinical Governance",
    summary:
      "Structured quality management systems, patient safety frameworks, NABL (ISO 15189) lab readiness, and MVTF & insurer empanelment governance.",
    highlights: [
      "Quality Improvement Programmes (QIP) & KPI dashboards",
      "CGHS, IRDA cashless & MVTF empanelment readiness",
      "NABL (ISO 15189) diagnostic laboratory preparation",
    ],
    href: "/hospital-quality-management",
  },
  {
    slug: "nabh-documentation-implementation",
    title: "NABH Documentation & Implementation",
    shortTag: "Systems & Records",
    summary:
      "Practical hospital consents, manuals, SOPs, forms, checklists, legal compliance matrices, and MOUs designed for everyday clinical teams—not shelf-only files.",
    highlights: [
      "Customised clinical & administrative SOPs and manuals",
      "Statutory compliance & outsourced service provider MOUs",
      "Hands-on department-by-department implementation",
    ],
    href: "/nabh-documentation-implementation",
  },
  {
    slug: "staff-training",
    title: "Hospital Staff Training",
    shortTag: "Capacity Building",
    summary:
      "Practical role-based training for management, doctors, nursing teams, and support staff covering quality improvement, infection control, and emergency safety codes.",
    highlights: [
      "Hospital Infection Control (HIC) & BMW practices",
      "Safety codes (Code Blue, Code Red, Code Pink & more)",
      "Live mock drills & pre-assessment staff readiness",
    ],
    href: "/staff-training",
  },
];

export const PDF_SERVICE_MATRIX: AccreditationServiceRow[] = [
  {
    service: "NABH Accreditation – HCO",
    applicableTo: "Hospitals with 50 beds and above",
    coverage: "Pre-accreditation and full NABH accreditation support.",
    href: "/nabh-accreditation-consultancy#hco",
  },
  {
    service: "NABH Accreditation – SHCO",
    applicableTo: "Small healthcare organisations with fewer than 50 beds",
    coverage:
      "Pre-accreditation (HOPE scheme) and full NABH accreditation.",
    href: "/nabh-accreditation-consultancy#shco",
  },
  {
    service: "CGHS & Cashless Empanelment",
    applicableTo: "Hospitals seeking government and insurer panels",
    coverage:
      "Guidance on empanelment requirements for CGHS and cashless services.",
    href: "/hospital-quality-management#empanelment",
  },
  {
    service: "Dental Clinics",
    applicableTo: "Dental clinics and dental centres",
    coverage: "Accreditation support tailored to dental practice standards.",
    href: "/nabh-accreditation-consultancy#speciality",
  },
  {
    service: "Eye Clinics",
    applicableTo: "Eye clinics and eye-care centres",
    coverage: "Accreditation support tailored to eye-care standards.",
    href: "/nabh-accreditation-consultancy#speciality",
  },
  {
    service: "NABL – Medical Laboratories (ISO 15189)",
    applicableTo: "Diagnostic and pathology laboratories",
    coverage: "Preparation for NABL accreditation under ISO 15189.",
    href: "/hospital-quality-management#nabl",
  },
  {
    service: "MVTF Empanelment",
    applicableTo: "Facilities and facilitators in medical value travel",
    coverage:
      "Support with Medical Value Travel Facilitator (MVTF) empanelment.",
    href: "/hospital-quality-management#mvtf",
  },
  {
    service: "NABH AYUSH Accreditation",
    applicableTo: "AYUSH hospitals and facilities",
    coverage: "Guidance on empanelment requirements for AYUSH hospitals.",
    href: "/nabh-accreditation-consultancy#speciality",
  },
  {
    service: "NABH Wellness Centre Accreditation",
    applicableTo: "Wellness and preventive healthcare centres",
    coverage: "Guidance on empanelment requirements for Wellness Centre.",
    href: "/nabh-accreditation-consultancy#speciality",
  },
];

export const THREE_STAGE_APPROACH: ApproachStage[] = [
  {
    stage: "STAGE I",
    title: "Assess & Document",
    summary:
      "Establish a clear baseline of current hospital practices, statutory compliance, and tailored documentation.",
    items: [
      "Gap analysis and self-assessment against NABH standard requirements",
      "Statutory compliance review and gap identification",
      "Awareness sessions on the standards for management, doctors and staff",
      "Documentation: hospital consents, manuals and SOPs, forms, checklists and records, legal compliance",
    ],
  },
  {
    stage: "STAGE II",
    title: "Implement & Train",
    summary:
      "Embed quality, patient safety, and infection prevention practices across clinical and support departments.",
    items: [
      "Corrective actions on the gaps identified",
      "Training on quality improvement, hospital infection control and safety codes",
      "Mock drills across clinical and facility teams",
      "MOUs with outsourced service providers",
    ],
  },
  {
    stage: "STAGE III",
    title: "Monitor & Apply",
    summary:
      "Verify operational readiness through audits and indicators before formal accreditation submission.",
    items: [
      "Selection and monitoring of key performance indicators (KPIs)",
      "NABH standards in daily hospital practice",
      "Internal auditing, QIP and clinical audit monitoring",
      "Readiness for pre-audit and final assessment",
      "Application to NABH: upload documents and coordinate accreditation fee submission",
    ],
  },
];

export const NABH_STANDARD_AREAS: string[] = [
  "Access, assessment and continuity of care",
  "Care of patients and management of medication",
  "Patient rights and education",
  "Hospital infection control",
  "Patient safety and quality improvement",
  "Responsibilities of management",
  "Facility management and safety",
  "Human resource and information management",
];

export const WHY_ACCREDITATION_MATTERS: Array<{
  title: string;
  description: string;
}> = [
  {
    title: "Quality Healthcare Services",
    description:
      "Helps organisations deliver consistent, safe and evidence-based care across every clinical touchpoint.",
  },
  {
    title: "Patient Trust & Confidence",
    description:
      "Accreditation serves as a visible institutional commitment to patient safety, dignity, and rights.",
  },
  {
    title: "Sustained Quality",
    description:
      "Defined processes, regular internal audits, and monitored indicators keep service standards from slipping over time.",
  },
  {
    title: "Insurance & Empanelment",
    description:
      "IRDA has made it mandatory for healthcare establishments empanelled with insurers to provide cashless services in line with NABH Entry Level standards.",
  },
  {
    title: "Stronger Operations",
    description:
      "Clear SOPs, trained staff, and monitored clinical and operational indicators reduce errors and improve day-to-day efficiency.",
  },
];

export const ELLITE_STRENGTHS: Array<{
  title: string;
  description: string;
}> = [
  {
    title: "Good Documentation",
    description:
      "Complete, well-organised consents, manuals, SOPs, forms, checklists and records, aligned with legal and statutory requirements.",
  },
  {
    title: "Best Training",
    description:
      "Practical training for management, doctors and staff on quality improvement, infection control, safety codes and mock drills.",
  },
  {
    title: "Guidance Till Accreditation",
    description:
      "Structured support at every step, from initial gap analysis to pre-audit readiness and NABH application submission.",
  },
  {
    title: "Cost Effective",
    description:
      "Transparent, value-driven consultancy suited to hospitals, nursing homes, and clinics of every bed size and operational maturity.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question:
      "What is the difference between NABH HCO and NABH SHCO accreditation?",
    answer:
      "NABH HCO (Healthcare Organisations) standards apply to hospitals with 50 beds and above, whereas NABH SHCO (Small Healthcare Organisations) applies to hospitals and nursing homes with fewer than 50 beds. Both pathways include pre-accreditation (including the HOPE scheme for SHCO) and full accreditation levels.",
  },
  {
    question:
      "Why do hospitals need NABH Entry Level compliance for cashless insurance?",
    answer:
      "IRDA guidelines mandate that healthcare establishments empanelled with insurance companies provide cashless services in alignment with NABH Entry Level standards. Achieving pre-accreditation or full NABH accreditation streamlines insurer empanelment as well as CGHS and government panel eligibility.",
  },
  {
    question: "How does ELLITE's Outsourced Quality Department work?",
    answer:
      "Instead of hiring and training a full internal quality team from scratch, hospitals can engage ELLITE Consultancy's experienced Quality Professionals and Infection Control Nurses (ICNs) to manage KPI monitoring, internal audits, QIPs, clinical audits, staff refresher training, and ongoing compliance.",
  },
  {
    question:
      "Does ELLITE Consultancy support hospitals outside Mumbai as well?",
    answer:
      "Yes. While ELLITE Consultancy's Hospital Division is based in Andheri (E), Mumbai, we support hospitals, nursing homes, diagnostic laboratories, dental clinics, eye clinics, and AYUSH or wellness centres across Mumbai, Maharashtra, and pan-India.",
  },
  {
    question:
      "Will our doctors and nursing staff be overwhelmed by documentation?",
    answer:
      "No. Our approach is collaborative and implementation-oriented. We tailor SOPs, consents, forms, and checklists to your hospital's infrastructure and team workflow so quality systems work smoothly in daily clinical practice rather than remaining shelf-only files.",
  },
];
