"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { siteConfig } from "@/config/site";
import {
  demoRequestMailtoHref,
  FORM_ERROR_CODES,
  type FormErrorCode,
  formMessages,
} from "@/lib/form-messages";

type FormStatus = "idle" | "submitting" | "success" | "error";

const tradeOptions = [
  ...siteConfig.trades.live.map((t) => ({ value: t.id, label: t.label })),
  { value: "other", label: "Other trade" },
];

export function EarlyAccessForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<FormErrorCode | null>(null);
  const [lastPayload, setLastPayload] = useState<{
    name: string;
    company: string;
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);
    setErrorCode(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      trade: String(data.get("trade") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        code?: FormErrorCode;
      };

      if (!response.ok || !result.ok) {
        setLastPayload({
          name: payload.name,
          company: payload.company,
          message: payload.message,
        });
        const code =
          result.code ??
          (result.error?.includes("LEAD_FORGE_WEBHOOK")
            ? FORM_ERROR_CODES.STORAGE_UNAVAILABLE
            : undefined);
        setErrorCode(code ?? null);
        const message =
          result.error ??
          (code === FORM_ERROR_CODES.STORAGE_UNAVAILABLE
            ? formMessages.storageUnavailable
            : "Something went wrong. Please try again.");
        throw new Error(message);
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="early-access" className="scroll-mt-20 bg-[var(--color-primary)] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {siteConfig.brand.demoCta} or {siteConfig.brand.earlyAccessCta.toLowerCase()}
            </h2>
            <p className="mt-4 text-lg text-white/90">
              Tell us about your shop. We&apos;ll reach out to schedule a walkthrough and discuss whether Lead-forge is a
              fit for your workflow.
            </p>
            <p className="mt-6 text-sm text-white/70">
              Prefer email? Write us at{" "}
              <a href={`mailto:${siteConfig.brand.contactEmail}`} className="underline underline-offset-2">
                {siteConfig.brand.contactEmail}
              </a>
              .
            </p>
          </div>

          <FormPanel
            status={status}
            errorMessage={errorMessage}
            errorCode={errorCode}
            mailtoHref={
              lastPayload
                ? demoRequestMailtoHref(lastPayload)
                : demoRequestMailtoHref()
            }
            onSubmit={handleSubmit}
            onResetSuccess={() => {
              setStatus("idle");
              setErrorMessage(null);
              setErrorCode(null);
            }}
          />
        </div>
      </div>
    </section>
  );
}

function FormPanel({
  status,
  errorMessage,
  errorCode,
  mailtoHref,
  onSubmit,
  onResetSuccess,
}: {
  status: FormStatus;
  errorMessage: string | null;
  errorCode: FormErrorCode | null;
  mailtoHref: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onResetSuccess: () => void;
}) {
  if (status === "success") {
    return (
      <div
        className="rounded-2xl bg-white p-8 text-[var(--color-text)] shadow-xl"
        role="status"
        aria-live="polite"
      >
        <p className="text-lg font-semibold text-[var(--color-success)]">Thanks—we got your request.</p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          We&apos;ll be in touch shortly at the email you provided. If you need to reach us sooner, use{" "}
          {siteConfig.brand.contactEmail}.
        </p>
        <button
          type="button"
          className="mt-6 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline"
          onClick={onResetSuccess}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl bg-white p-6 shadow-xl sm:p-8"
      aria-busy={status === "submitting"}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Name" htmlFor="name" required className="sm:col-span-1">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            disabled={status === "submitting"}
          />
        </FormField>
        <FormField label="Company" htmlFor="company" required className="sm:col-span-1">
          <input
            id="company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            className={inputClass}
            disabled={status === "submitting"}
          />
        </FormField>
        <FormField label="Trade" htmlFor="trade" required className="sm:col-span-2 sm:max-w-xs">
          <select id="trade" name="trade" required className={inputClass} disabled={status === "submitting"} defaultValue="">
            <option value="" disabled>
              Select your trade
            </option>
            {tradeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            disabled={status === "submitting"}
          />
        </FormField>
        <FormField label="Phone" htmlFor="phone" required>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClass}
            disabled={status === "submitting"}
          />
        </FormField>
        <FormField label="Message (optional)" htmlFor="message" className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={4}
            className={inputClass}
            disabled={status === "submitting"}
            placeholder="What’s your biggest follow-up challenge today?"
          />
        </FormField>
      </div>

      {errorMessage ? (
        <div
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
          role="alert"
        >
          <p>{errorMessage}</p>
          {errorCode === FORM_ERROR_CODES.STORAGE_UNAVAILABLE ||
          errorCode === FORM_ERROR_CODES.WEBHOOK_FAILED ? (
            <a
              href={mailtoHref}
              className="mt-3 inline-flex font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
            >
              Email {siteConfig.brand.contactEmail} instead
            </a>
          ) : null}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full rounded-lg bg-[var(--color-accent)] px-6 py-3.5 font-semibold text-white transition hover:bg-[var(--color-accent-light)] disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Submit request"}
      </button>
      <p className="mt-3 text-center text-xs text-[var(--color-text-muted)]">
        By submitting, you agree we may contact you about Lead-forge. We don&apos;t sell your information.
      </p>
    </form>
  );
}

const inputClass =
  "mt-1 w-full rounded-lg border border-[var(--color-border)] bg-white px-3 py-2.5 text-sm text-[var(--color-text)] shadow-sm focus:border-[var(--color-primary)] focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-[var(--color-primary)]/30";

function FormField({
  label,
  htmlFor,
  children,
  required,
  className,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-[var(--color-text)]">
        {label}
        {required ? (
          <span className="text-[var(--color-accent)]" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
    </div>
  );
}