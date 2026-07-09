import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { posts, sharedTemplates, webinars } from "@/data/community";

export const metadata: Metadata = {
  title: "Community & Marketplace",
  description:
    "Peer Q&A, shared automation templates, and expert-led webinars.",
};

export default function CommunityPage() {
  return (
    <>
      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Community
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold text-ink md:text-5xl">
            Learn together. Share what works.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            Peer Q&A, marketplace templates, and webinars—so learners and owners
            improve in public.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Q&A"
        title="Recent discussions"
        description="Ask about prompts, ethics, or SME workflows. Experts and peers reply."
      >
        <div className="space-y-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-3xl border border-line bg-paper p-5"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                <span>{post.author}</span>
                <span>·</span>
                <span>{post.role}</span>
                <span>·</span>
                <span>{post.replies} replies</span>
              </div>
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
        eyebrow="Marketplace"
        title="Shared automation templates"
        description="Peer-created flows you can remix for your shop, cafe, or agency."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {sharedTemplates.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-line bg-paper p-5 shadow-[var(--shadow)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {item.category} · {item.downloads} downloads
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{item.summary}</p>
              <p className="mt-4 text-sm font-medium text-teal">by {item.author}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Events"
        title="Expert-led webinars"
        description="Live sessions for first-time owners and ethics-minded teams."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {webinars.map((webinar) => (
            <div
              key={webinar.id}
              className="rounded-3xl border border-line bg-ink p-5 text-paper"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
                {webinar.audience} · {webinar.minutes} min
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold">
                {webinar.title}
              </h3>
              <p className="mt-3 text-sm text-white/70">
                {webinar.host} · {webinar.date}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
