import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { plans } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Free starter, Pro at $15/month, and custom enterprise for multi-team AI rollouts.",
};

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Pricing
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold text-ink md:text-5xl">
            Affordable tiers that match how you grow
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            Start free as a learner. Upgrade to Pro when you launch workflows.
            Enterprise for multi-team localization across PH and SEA.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Plans"
        title="Choose your access"
        description="Transparent pricing—no opaque LMS quotes to get started."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col rounded-3xl border p-6 ${
                plan.featured
                  ? "border-teal bg-teal text-paper shadow-[var(--shadow)]"
                  : "border-line bg-paper"
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                  plan.featured ? "text-white/70" : "text-ink-soft"
                }`}
              >
                {plan.name}
              </p>
              <p className="font-display mt-3 text-4xl font-semibold">
                {plan.price}
                <span
                  className={`text-base font-medium ${
                    plan.featured ? "text-white/70" : "text-ink-soft"
                  }`}
                >
                  {" "}
                  {plan.period}
                </span>
              </p>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  plan.featured ? "text-white/80" : "text-ink-soft"
                }`}
              >
                {plan.description}
              </p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span aria-hidden className="mt-0.5">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={plan.id === "enterprise" ? "mailto:hello@aistarterhub.app" : "/learn"}
                className={`focus-ring mt-8 inline-flex justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-paper text-ink hover:bg-teal-soft"
                    : "bg-ink text-paper hover:bg-ink-soft"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
