"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { ConsultationForm } from "./ConsultationForm";

export function ConsultationFormWithQuery() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || undefined;

  return <ConsultationForm defaultService={serviceParam} />;
}
