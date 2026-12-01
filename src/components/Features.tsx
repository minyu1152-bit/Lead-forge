const features = [
  {
    title: "Instant SMS & email replies",
    description: "Homeowners hear back quickly—with your tone and business name, not a generic autoresponder.",
  },
  {
    title: "Smart qualification",
    description: "Collect address, urgency, system type, and photos before your dispatcher gets involved.",
  },
  {
    title: "Missed-call recovery",
    description: "Turn voicemails and unanswered rings into text conversations that can book a slot.",
  },
  {
    title: "Office handoff",
    description: "Booked jobs and ready-to-call leads land in your queue with full context—no re-reading threads.",
  },
  {
    title: "After-hours coverage",
    description: "Evenings and weekends get the same fast follow-up without paying for overnight staff.",
  },
  {
    title: "Lead dashboard",
    description: "Filter by status, trade, and channel. Know what needs a human touch versus what's already handled.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Built for busy shop owners
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-muted)]">
            Everything you need to stop losing leads to slow follow-up—without hiring another full-time coordinator.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-xl border border-[var(--color-border)] p-6 transition-shadow hover:shadow-md"
            >
              <div
                className="mb-4 h-1 w-12 rounded-full bg-[var(--color-accent)]"
                aria-hidden
              />
              <h3 className="text-lg font-semibold text-[var(--color-text)]">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}