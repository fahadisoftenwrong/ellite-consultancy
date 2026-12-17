import type { Metadata } from "next";
import { SITE_CONFIG } from "./site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  publishedTime,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${path}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.legalName,
    description:
      "Healthcare quality and accreditation consultancy in India specialising in NABH Accreditation Consultancy (HCO, SHCO, Dental, Eye, AYUSH, Wellness), Outsourced Quality Department, Hospital Quality Management, NABL ISO 15189, CGHS & Cashless Empanelment, and Staff Training.",
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.primaryPhone,
    slogan: SITE_CONFIG.tagline,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.consultant.name,
      jobTitle: SITE_CONFIG.consultant.role,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.contact.addressLine1,
      addressLocality: "Andheri (E), Mumbai",
      addressRegion: SITE_CONFIG.contact.state,
      postalCode: SITE_CONFIG.contact.postalCode,
      addressCountry: SITE_CONFIG.contact.country,
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.contact.primaryPhone,
      contactType: "consultation",
      email: SITE_CONFIG.contact.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.url}/#mumbai-office`,
    name: `${SITE_CONFIG.name} – Mumbai`,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.contact.primaryPhone,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.contact.addressLine1,
      addressLocality: "Andheri (E), Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400059",
      addressCountry: "IN",
    },
    areaServed: "Mumbai, Maharashtra & Pan-India",
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function getServiceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${SITE_CONFIG.url}${path}`,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function getArticleSchema({
  title,
  description,
  path,
  publishedTime,
  authorName,
}: {
  title: string;
  description: string;
  path: string;
  publishedTime: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedTime,
    dateModified: publishedTime,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}${path}`,
    },
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}
