import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { privacy } from "@/data/privacy";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${site.name} stores for Gmail sign-in and ₱50 unlock claims.`,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <Section
      eyebrow="Trust"
      title={privacy.title}
      description={`${privacy.intro} Last updated ${privacy.updated}.`}
    >
      <div className="max-w-2xl space-y-8">
        {privacy.sections.map((section) => (
          <article key={section.heading}>
            <h3 className="font-display text-xl font-semibold text-ink">
              {section.heading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
              {section.body.map((line) => (
                <li key={line}>· {line}</li>
              ))}
            </ul>
          </article>
        ))}
        <p className="text-sm text-ink-soft">
          Questions:{" "}
          <a
            href={`mailto:${site.contactEmail}`}
            className="font-semibold text-teal hover:text-teal-deep"
          >
            {site.contactEmail}
          </a>
          .
        </p>
      </div>
    </Section>
  );
}
