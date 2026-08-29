import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { sampleQuestions, sampleTemplates } from "@/data/community";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Practice examples",
  description:
    "Sample questions and outlines from the training packs. Not a live forum.",
  alternates: { canonical: "/community/" },
};

export default function CommunityPage() {
  return (
    <>
      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Practice
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold text-ink md:text-5xl">
            Sample questions from the packs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            These are written examples so you can see the tone of the PDFs. This
            is not a live Q&amp;A board, marketplace, or webinar calendar. For
            a real question,{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-semibold text-teal hover:text-teal-deep"
            >
              email {site.contactEmail}
            </a>
            .
          </p>
        </div>
      </section>

      <Section
        eyebrow="Examples"
        title="Questions you will practice"
        description="Use them in ChatGPT or Gemini while you work through a pack. Nobody else is posting here yet."
      >
        <div className="space-y-3">
          {sampleQuestions.map((post) => (
            <article
              key={post.id}
              className="rounded-3xl border border-line bg-paper p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Sample · {post.pack}
              </p>
              <h3 className="font-display mt-2 text-xl font-semibold text-ink">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {post.body}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-mist px-2.5 py-1 text-xs text-ink-soft"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="From the business packs"
        title="Outlines you can copy"
        description="Full worksheets are in the paid PDFs. These titles are a preview, not downloadable community files."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {sampleTemplates.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-line bg-paper p-5 shadow-[var(--shadow)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {item.category} · {item.pack}
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{item.summary}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Events"
        title="No live webinars yet"
        description={`Work at your own pace with the packs. If you want a small group session, email ${site.contactEmail} — we will not list fake dates.`}
      >
        <Link
          href="/materials"
          className="focus-ring inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-ink-soft"
        >
          Open training packs
        </Link>
      </Section>
    </>
  );
}
