"use client";

import { useId, useState } from "react";

const faqs = [
  {
    question: "Does Lead-forge replace my office staff?",
    answer:
      "No. It handles first response and routine follow-up so your team spends time on dispatch, complex quotes, and customer relationships—not chasing voicemails.",
  },
  {
    question: "What do I need to connect?",
    answer:
      "We'll work with your existing business phone line and email during onboarding. Exact integrations depend on your setup—we'll map that in your demo.",
  },
  {
    question: "Is the AI sending messages on its own?",
    answer:
      "Yes, within rules you approve—tone, what to ask, and when to escalate to a person. You stay in control of what gets automated versus handed off.",
  },
  {
    question: "Who is early access for?",
    answer:
      "Owner-operators and small teams in HVAC and plumbing who feel the pain of missed calls and slow email replies. We're prioritizing shops ready to pilot with us.",
  },
  {
    question: "Where is Lead-forge based?",
    answer:
      "Lead-forge is founded by Jerry Weng and built in British Columbia, Canada—focused first on trades contractors here and across North America.",
  },
];

export function FAQ() {
  const baseId = useId();

  return (
    <section id="faq" className="scroll-mt-20 bg-[var(--color-surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
          Frequently asked questions
        </h2>

        <dl className="mt-10 space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={faq.question} id={`${baseId}-${index}`} question={faq.question} answer={faq.answer} />
          ))}
        </dl>
      </div>
    </section>
  );
}

function FAQItem({ id, question, answer }: { id: string; question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-white">
      <dt>
        <button
          type="button"
          id={`${id}-button`}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[var(--color-text)]"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
        >
          {question}
          <span className="shrink-0 text-[var(--color-primary)]" aria-hidden>
            {open ? "−" : "+"}
          </span>
        </button>
      </dt>
      <dd
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        hidden={!open}
        className="border-t border-[var(--color-border)] px-5 py-4 text-sm leading-relaxed text-[var(--color-text-muted)]"
      >
        {answer}
      </dd>
    </div>
  );
}