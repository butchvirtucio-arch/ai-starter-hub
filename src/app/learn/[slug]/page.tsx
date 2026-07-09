import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/data/courses";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course" };
  return { title: course.title, description: course.summary };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <Link
        href="/learn"
        className="focus-ring text-sm font-medium text-teal hover:underline"
      >
        ← Learner hub
      </Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
        {course.level} · {course.minutes} min · {course.modules} modules
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-ink md:text-5xl">
        {course.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">{course.summary}</p>

      {course.ethicsNote ? (
        <p className="mt-6 rounded-2xl border border-amber/30 bg-amber-soft px-4 py-3 text-sm text-ink">
          {course.ethicsNote}
        </p>
      ) : null}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Learning objectives
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
          {course.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">Lessons</h2>
        <ol className="mt-4 space-y-3">
          {course.lessons.map((lesson, index) => (
            <li
              key={lesson.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-paper px-4 py-3"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  {index + 1}. {lesson.type}
                </p>
                <p className="mt-1 font-medium text-ink">{lesson.title}</p>
              </div>
              <p className="shrink-0 text-sm text-ink-soft">{lesson.minutes} min</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/learn"
          className="focus-ring rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-paper hover:bg-teal-deep"
        >
          Back to paths
        </Link>
        <Link
          href="/business"
          className="focus-ring rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Apply in Business mode
        </Link>
      </div>
    </article>
  );
}
