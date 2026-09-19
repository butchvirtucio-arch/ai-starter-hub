import type { Metadata } from "next";
import Link from "next/link";
import { BusinessDashboard } from "@/components/BusinessDashboard";
import { RoiCalculator } from "@/components/RoiCalculator";
import { Section } from "@/components/Section";
import { categoryLabels, templates } from "@/data/templates";

export const metadata: Metadata = {
  title: "Business Hub",
  description:
    "AI onboarding templates, ROI calculator, analytics, and integration guides for SMEs.",
};

export default function BusinessPage() {
  return (
    <>
      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
            Business mode
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold text-ink md:text-5xl">
            Onboard AI into your workflows with proof of value
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            Templates for HR, customer service, and marketing—plus ROI math and
            a dashboard snapshot so owners can see impact fast.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#templates"
              className="focus-ring rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-ink-soft"
            >
              Browse templates
            </Link>
            <Link
              href="/learn"
              className="focus-ring rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink"
            >
              Need the basics first?
            </Link>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Prove it"
        title="ROI calculator"
        description="Estimate hours and peso value before you buy tools or hire consultants."
      >
        <RoiCalculator />
      </Section>

      <Section
        id="templates"
        eyebrow="Quick-start suite"
        title="Automation templates"
        description="Launch one workflow this week. Localized notes for PH/SEA SMEs included."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {templates.map((template) => (
            <Link
              key={template.slug}
              href={`/business/${template.slug}`}
              className="focus-ring group rounded-3xl border border-line bg-paper p-5 shadow-[var(--shadow)] transition hover:-translate-y-0.5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {categoryLabels[template.category]} · {template.timeToLaunch}
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-ink group-hover:text-teal-deep">
                {template.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {template.summary}
              </p>
              <p className="mt-4 text-sm font-medium text-teal">{template.roiHint}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Visibility"
        title="Analytics dashboard"
        description="Track adoption, hours saved, and learning completion in one place."
      >
        <BusinessDashboard />
      </Section>

      <Section
        eyebrow="Integrations"
        title="Start with tools you already use"
        description="Guides assume email, Sheets, and chat apps—not a full enterprise stack."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Email + shared inbox",
            "Google Sheets / Drive",
            "Messenger / Viber / WhatsApp",
            "Slack / Teams (optional)",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-line bg-paper px-4 py-5 text-sm font-medium text-ink"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
