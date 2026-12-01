const steps = [
  {
    step: "1",
    title: "Capture every inquiry",
    description:
      "Connect your business phone and email. Missed calls, voicemails, and new messages flow into Lead-forge automatically.",
  },
  {
    step: "2",
    title: "Respond in minutes, not hours",
    description:
      "AI sends a friendly text or email right away—acknowledging the request, asking smart qualifying questions, and setting expectations.",
  },
  {
    step: "3",
    title: "Follow up until it's booked or closed",
    description:
      "Persistent, professional follow-up nudges homeowners who go quiet. Hot leads and booked jobs are flagged for your team.",
  },
  {
    step: "4",
    title: "Run everything from one dashboard",
    description:
      "See open leads, conversation history, and status at a glance. Your office hands off dispatch-ready work without chasing threads.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-[var(--color-surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">How it works</h2>
          <p className="mt-4 text-lg text-[var(--color-text-muted)]">
            Set it up once. Lead-forge keeps working while your crews are on the tools.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <li key={item.step} className="relative">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white"
                aria-hidden
              >
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[var(--color-text)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}