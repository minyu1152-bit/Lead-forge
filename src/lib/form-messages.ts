import { siteConfig } from "@/config/site";

export const FORM_ERROR_CODES = {
  STORAGE_UNAVAILABLE: "STORAGE_UNAVAILABLE",
  WEBHOOK_FAILED: "WEBHOOK_FAILED",
} as const;

export type FormErrorCode = (typeof FORM_ERROR_CODES)[keyof typeof FORM_ERROR_CODES];

export const formMessages = {
  storageUnavailable: `We couldn't save your request online yet. Please email ${siteConfig.brand.contactEmail} and we'll follow up shortly.`,
  webhookFailed: `We couldn't save your request right now. Please email ${siteConfig.brand.contactEmail} so we don't miss you.`,
  invalidInput: "Please check the form and try again.",
} as const;

export function demoRequestMailtoHref(prefill?: { name?: string; company?: string; message?: string }) {
  const subject = encodeURIComponent("Lead-forge demo / early access request");
  const lines = [
    prefill?.name ? `Name: ${prefill.name}` : "Name:",
    prefill?.company ? `Company: ${prefill.company}` : "Company:",
    "Trade:",
    "Phone:",
    "",
    prefill?.message ?? "I'd like to book a demo or join early access.",
  ];
  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${siteConfig.brand.contactEmail}?subject=${subject}&body=${body}`;
}