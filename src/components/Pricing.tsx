import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Simple pricing, launching soon
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-muted)]">
            We&apos;re onboarding our first HVAC and plumbing partners in BC and beyond. Early access members get
            preferred rates and a direct line to the product team.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-lg rounded-2xl border-2 border-[var(--color-primary)] bg-[var(--color-surface)] p-8 text-center shadow-lg">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-primary)]">Early access</p>
          <p className="mt-4 text-4xl font-bold text-[var(--color-text)]">Custom quote</p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Pricing will scale with call volume and team size. No public tiers yet—we&apos;ll tailor a plan in your demo.
          </p>
          <ul className="mt-8 space-y-3 text-left text-sm text-[var(--color-text-muted)]">
            <li className="flex gap-2">
              <span className="text-[var(--color-success)]" aria-hidden>
                ✓
              </span>
              Guided setup for phone and email
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--color-success)]" aria-hidden>
                ✓
              </span>
              AI follow-up tuned to your trade
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--color-success)]" aria-hidden>
                ✓
              </span>
              Dashboard for office and ownership
            </li>
          </ul>
          <Link
            href="#early-access"
            className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-[var(--color-accent)] px-6 py-3.5 font-semibold text-white transition hover:bg-[var(--color-accent-light)]"
          >
            {siteConfig.brand.earlyAccessCta}
          </Link>
        </div>
      </div>
    </section>
  );
}