import Link from "next/link";
import { siteConfig } from "@/config/site";

function DashboardPreview() {
  const illustrativeStats = [
    { label: "Inquiries captured today", value: "7", note: "Sample UI" },
    { label: "First response time", value: "< 2 min", note: "Sample UI" },
    { label: "Ready to dispatch", value: "3", note: "Sample UI" },
  ];

  return (
    <div
      className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-xl shadow-[var(--color-primary)]/10"
      role="img"
      aria-label="Sample lead dashboard interface"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
            Today&apos;s leads
          </p>
          <p className="text-lg font-semibold text-[var(--color-text)]">Lead inbox</p>
        </div>
        <span className="rounded-full bg-[var(--color-success)]/15 px-3 py-1 text-xs font-semibold text-[var(--color-success)]">
          AI active
        </span>
      </div>
      <ul className="space-y-3">
        {[
          { name: "Voicemail — no heat", status: "Booked", channel: "Phone" },
          { name: "Email — water heater quote", status: "Qualified", channel: "Email" },
          { name: "Missed call — AC install", status: "Following up", channel: "Phone" },
        ].map((lead) => (
          <li
            key={lead.name}
            className="flex items-center justify-between rounded-lg bg-[var(--color-surface)] px-4 py-3 text-sm"
          >
            <div>
              <p className="font-medium text-[var(--color-text)]">{lead.name}</p>
              <p className="text-xs text-[var(--color-text-muted)]">{lead.channel}</p>
            </div>
            <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-[var(--color-primary)]">
              {lead.status}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[var(--color-border)] pt-4">
        {illustrativeStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-lg font-bold text-[var(--color-primary)]">{stat.value}</p>
            <p className="text-[10px] leading-tight text-[var(--color-text-muted)]">{stat.label}</p>
            <p className="text-[9px] text-[var(--color-text-muted)]/70">({stat.note})</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-bg)]">
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[var(--color-primary)]/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[var(--color-accent)]/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-white px-3 py-1 text-xs font-medium uppercase tracking-wide text-[var(--color-primary)]">
            Built for HVAC &amp; plumbing shops
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.25rem] lg:leading-tight">
            {siteConfig.brand.tagline}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-muted)]">
            {siteConfig.brand.shortDescription}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#early-access"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-[var(--color-accent-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              {siteConfig.brand.demoCta}
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--color-border)] bg-white px-6 py-3.5 text-base font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              See how it works
            </Link>
          </div>
          <p className="mt-6 text-sm text-[var(--color-text-muted)]">
            Serving trade contractors from {siteConfig.brand.location}. Founded by {siteConfig.brand.founder}.
          </p>
        </div>

        <DashboardPreview />
      </div>
    </section>
  );
}