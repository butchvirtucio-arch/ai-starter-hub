import type { Metadata } from "next";
import Link from "next/link";
import { MicroCard } from "@/components/MicroCard";
import { Quiz } from "@/components/Quiz";
import { Section } from "@/components/Section";
import { TutorCompanion } from "@/components/TutorCompanion";
import { courses, learningPaths } from "@/data/courses";
import { foundationsQuiz } from "@/data/quizzes";

export const metadata: Metadata = {
  title: "Learner Hub",
  description:
    "Beginner AI courses, practice labs, quizzes, and an AI tutor companion.",
};

export default function LearnPage() {
  return (
    <>
      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Beginner mode
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold text-ink md:text-5xl">
            Guided AI learning that fits in your day
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            Microlearning cards, interactive labs, quizzes, and ethics basics—
            then switch to Business mode when you&apos;re ready to apply.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/learn/ai-foundations"
              className="focus-ring rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-paper hover:bg-teal-deep"
            >
              Start AI Foundations
            </Link>
            <Link
              href="/business"
              className="focus-ring rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:bg-mist"
            >
              Switch to Business
            </Link>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Personalized paths"
        title="Pick a path, not a catalog maze"
        description="Short sequences designed for absolute beginners and owner-operators."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {learningPaths.map((path) => (
            <div
              key={path.id}
              className="rounded-3xl border border-line bg-paper p-5 shadow-[var(--shadow)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {path.audience === "learner" ? "Learner" : "Owner path"}
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-ink">
                {path.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{path.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {path.courseSlugs.map((slug) => {
                  const course = courses.find((item) => item.slug === slug);
                  return (
                    <li key={slug}>
                      <Link
                        href={`/learn/${slug}`}
                        className="focus-ring text-teal hover:underline"
                      >
                        {course?.title ?? slug}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Microlearning"
        title="Today’s cards"
        description="Mobile-first lessons you can finish between meetings."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <MicroCard
              key={course.slug}
              href={`/learn/${course.slug}`}
              eyebrow={course.level}
              title={course.title}
              meta={`${course.minutes} min · ${course.modules} modules`}
              tone={index % 3 === 0 ? "teal" : index % 3 === 1 ? "amber" : "default"}
            />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Practice"
        title="Tutor + quiz checkpoint"
        description="Ask Hub for guided tips, then lock in the basics with a short quiz."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <TutorCompanion />
          <Quiz questions={foundationsQuiz} />
        </div>
      </Section>
    </>
  );
}
