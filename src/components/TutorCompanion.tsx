"use client";

import { useState } from "react";

const tips = [
  {
    q: "How do I start prompting?",
    a: "Give role + task + constraints. Example: “You are a cafe manager. Draft a polite 3-sentence reply to a late order. Keep it under 60 words.”",
  },
  {
    q: "Is AI safe for customer data?",
    a: "Don’t paste private IDs, full databases, or payment details. Use approved knowledge snippets and keep humans in the loop for refunds.",
  },
  {
    q: "What should I automate first?",
    a: "Pick a repetitive, low-risk task with a clear checklist—like FAQ replies or new-hire welcome packs—then measure time saved.",
  },
];

export function TutorCompanion() {
  const [active, setActive] = useState(0);
  const tip = tips[active];

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-teal-soft/50 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            AI tutor companion
          </p>
          <p className="font-display text-lg font-semibold text-ink">Ask Hub</p>
        </div>
        <span className="animate-pulse-soft inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          {tips.map((item, index) => (
            <button
              key={item.q}
              type="button"
              onClick={() => setActive(index)}
              className={`focus-ring rounded-full px-3 py-1.5 text-xs font-medium transition ${
                active === index
                  ? "bg-teal text-paper"
                  : "bg-mist text-ink-soft hover:text-ink"
              }`}
            >
              {item.q}
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-mist px-4 py-4 text-sm leading-relaxed text-ink">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Guided answer
          </p>
          <p className="mt-2">{tip.a}</p>
        </div>
        <p className="text-xs text-ink-soft">
          Demo tutor with curated answers. Pro unlocks personalized paths and
          practice feedback.
        </p>
      </div>
    </div>
  );
}
