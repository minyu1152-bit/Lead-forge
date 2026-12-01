import { siteConfig } from "@/config/site";

export function Trades() {
  return (
    <section id="trades" className="scroll-mt-20 border-y border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">Trades we serve</h2>
          <p className="mt-4 text-lg text-[var(--color-text-muted)]">
            Starting with the trades where speed-to-lead matters most—expanding to adjacent fields next.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {siteConfig.trades.live.map((trade) => (
            <li
              key={trade.id}
              className="flex items-start gap-4 rounded-xl border-2 border-[var(--color-primary)]/30 bg-white p-6"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-bold text-white">
                ✓
              </span>
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-text)]">{trade.label}</h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{trade.description}</p>
                <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wide text-[var(--color-success)]">
                  Available at launch
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <p className="text-sm font-medium text-[var(--color-text-muted)]">Coming soon</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {siteConfig.trades.comingSoon.map((trade) => (
              <li
                key={trade.id}
                className="rounded-full border border-dashed border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-text-muted)]"
              >
                {trade.label}
              </li>
            ))}
            <li className="rounded-full border border-dashed border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-text-muted)]">
              More trades
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}