"use client";

import Link from "next/link";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { Section } from "@/components/Section";
import { courses } from "@/data/courses";
import { plans } from "@/data/pricing";
import { templates } from "@/data/templates";
import { site } from "@/data/site";
import { useMode } from "@/lib/mode";

export default function HomePage() {
  const { mode } = useMode();
  const primaryHref = mode === "learner" ? "/learn" : "/business";
  const primaryLabel =
    mode === "learner" ? "Start learning" : "Open business hub";

  return (
    <>
      <section className="hero-plane relative min-h-[88vh] overflow-hidden text-paper">
        <div className="grain absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 md:px-6 md:pb-24">
          <p className="animate-rise font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl">
            {site.name}
          </p>
          <h1 className="animate-rise-delay-1 mt-4 max-w-xl text-xl font-medium leading-snug text-white/90 md:text-2xl">
            {site.tagline}
          </h1>
          <p className="animate-rise-delay-2 mt-4 max-w-lg text-sm leading-relaxed text-white/70 md:text-base">
            One hub for guided AI learning and SME onboarding automation—switch
            between Learner and Business when you&apos;re ready to apply.
          </p>
          <div className="animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={primaryHref}
              className="focus-ring rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition hover:bg-teal-soft"
            >
              {primaryLabel}
            </Link>
            <Link
              href="/pricing"
              className="focus-ring rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-white/10"
            >
              See plans
            </Link>
            <ModeSwitcher />
          </div>
        </div>
      </section>

      <Section
        eyebrow="Dual access"
        title={
          mode === "learner"
            ? "Learn AI with guided steps"
            : "Apply AI to real workflows"
        }
        description={
          mode === "learner"
            ? "Tutorials, labs, quizzes, and ethics basics—built for first-time learners."
            : "Onboarding templates, ROI math, and dashboards—built for owners who need proof of value."
        }
      >
        <div className="grid gap-4 md:grid-cols-3">
          {(mode === "learner"
            ? [
                {
                  title: "Step-by-step basics",
                  body: "Microlearning cards you can finish on a commute.",
                },
                {
                  title: "Practice labs",
                  body: "Chatbot drills and drag-and-drop automation demos.",
                },
                {
                  title: "Ethics checkpoints",
                  body: "Privacy, bias, and trust—localized for Asia SMEs.",
                },
              ]
            : [
                {
                  title: "Onboarding templates",
                  body: "HR, customer service, and marketing flows ready to launch.",
                },
                {
                  title: "ROI calculator",
                  body: "Show hours and peso value before you commit budget.",
                },
                {
                  title: "Integration guides",
                  body: "Email, Sheets, chat apps—start without a full IT team.",
                },
              ]
          ).map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-line bg-paper/80 p-5"
            >
              <h3 className="font-display text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Catalog preview"
        title="Courses meet templates"
        description="Beginners build confidence. Owners ship one workflow. Same platform."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-paper p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
              Learner
            </p>
            <ul className="mt-4 space-y-3">
              {courses.slice(0, 3).map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/learn/${course.slug}`}
                    className="focus-ring block rounded-2xl bg-mist px-4 py-3 transition hover:bg-teal-soft/60"
                  >
                    <p className="font-medium text-ink">{course.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      {course.minutes} min · {course.level}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-paper p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
              Business
            </p>
            <ul className="mt-4 space-y-3">
              {templates.slice(0, 3).map((template) => (
                <li key={template.slug}>
                  <Link
                    href={`/business/${template.slug}`}
                    className="focus-ring block rounded-2xl bg-mist px-4 py-3 transition hover:bg-amber-soft"
                  >
                    <p className="font-medium text-ink">{template.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      Launch in {template.timeToLaunch}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Affordable tiers"
        title="Start free. Scale when ROI is clear."
        description="Free starter, Pro at $10–20/month, and enterprise for multi-team rollouts."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl border p-5 ${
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
              <p className="font-display mt-2 text-3xl font-semibold">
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
                className={`mt-3 text-sm ${
                  plan.featured ? "text-white/80" : "text-ink-soft"
                }`}
              >
                {plan.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/pricing"
            className="focus-ring inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-ink-soft"
          >
            Compare plans
          </Link>
        </div>
      </Section>
    </>
  );
}
