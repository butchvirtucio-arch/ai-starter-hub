import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { site } from "@/data/site";
import { terms } from "@/data/terms";

export const metadata: Metadata = {
  title: "Terms",
  description: `Payment and refund rules for ${site.name} training packs.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <Section
      eyebrow="Trust"
      title={terms.title}
      description={`${terms.intro} Last updated ${terms.updated}.`}
    >
      <div className="max-w-2xl space-y-8">
        {terms.sections.map((section) => (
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
          Privacy details:{" "}
          <Link href="/privacy" className="font-semibold text-teal hover:text-teal-deep">
            Privacy
          </Link>
          . Questions:{" "}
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
