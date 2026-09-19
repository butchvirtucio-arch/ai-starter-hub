import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabels, getTemplate, templates } from "@/data/templates";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return templates.map((template) => ({ slug: template.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) return { title: "Template" };
  return { title: template.title, description: template.summary };
}

export default async function TemplatePage({ params }: Props) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <Link
        href="/business"
        className="focus-ring text-sm font-medium text-teal hover:underline"
      >
        ← Business hub
      </Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
        {categoryLabels[template.category]} · Launch in {template.timeToLaunch}
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-ink md:text-5xl">
        {template.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        {template.summary}
      </p>
      <p className="mt-6 rounded-2xl bg-teal-soft px-4 py-3 text-sm font-medium text-teal-deep">
        {template.roiHint}
      </p>
      {template.localizedNote ? (
        <p className="mt-3 rounded-2xl bg-amber-soft px-4 py-3 text-sm text-ink">
          {template.localizedNote}
        </p>
      ) : null}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Launch steps
        </h2>
        <ol className="mt-4 space-y-3">
          {template.steps.map((step, index) => (
            <li
              key={step}
              className="rounded-2xl border border-line bg-paper px-4 py-3 text-ink"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Step {index + 1}
              </span>
              <p className="mt-1">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Integrations
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {template.integrations.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line bg-mist px-3 py-1.5 text-sm text-ink"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/business#templates"
          className="focus-ring rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper"
        >
          More templates
        </Link>
        <Link
          href="/pricing"
          className="focus-ring rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Unlock Pro workflows
        </Link>
      </div>
    </article>
  );
}
