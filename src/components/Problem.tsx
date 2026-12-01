export function Problem() {
  return (
    <section id="problem" className="scroll-mt-20 border-y border-[var(--color-border)] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            When you&apos;re on a job site, leads don&apos;t wait
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-muted)]">
            Homeowners call the next contractor when nobody picks up. Emails sit in the inbox until tomorrow. By then,
            the job is gone.
          </p>
        </div>

        <Scenarios />
      </div>
    </section>
  );
}

function Scenarios() {
  const items = [
    {
      title: "Missed calls while crews are booked",
      body: "Dispatch is juggling routes. Voicemail piles up. Callbacks happen hours later—if at all.",
      icon: "phone" as const,
    },
    {
      title: "Email inquiries answered too slowly",
      body: "Quote requests need quick, professional replies. A slow response reads as unavailable.",
      icon: "mail" as const,
    },
    {
      title: "No single view of what slipped through",
      body: "Calls, texts, and email threads live in different places. It's hard to know what's still open.",
      icon: "inbox" as const,
    },
  ];

  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
        >
          <ScenarioIcon type={item.icon} />
          <h3 className="mt-4 text-lg font-semibold text-[var(--color-text)]">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{item.body}</p>
        </article>
      ))}

      <p className="col-span-full mt-4 text-center text-sm text-[var(--color-text-muted)]">
        <span className="font-medium text-[var(--color-text)]">Illustrative scenario:</span> A shop missing even a
        few follow-ups each week can leave meaningful revenue on the table—we help you close that gap without adding
        headcount.
      </p>
    </div>
  );
}

type ScenarioIconType = "phone" | "mail" | "inbox";

function ScenarioIcon({ type }: { type: ScenarioIconType }) {
  const className = "h-10 w-10 rounded-lg bg-[var(--color-primary)]/10 p-2 text-[var(--color-primary)]";

  switch (type) {
    case "phone":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      );
    case "mail":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      );
    case "inbox":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
      );
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}