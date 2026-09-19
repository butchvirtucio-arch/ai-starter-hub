import Link from "next/link";

export function MicroCard({
  href,
  eyebrow,
  title,
  meta,
  tone = "default",
}: {
  href: string;
  eyebrow: string;
  title: string;
  meta: string;
  tone?: "default" | "amber" | "teal";
}) {
  const toneClass =
    tone === "amber"
      ? "bg-amber-soft"
      : tone === "teal"
        ? "bg-teal-soft"
        : "bg-paper";

  return (
    <Link
      href={href}
      className={`focus-ring group block rounded-2xl border border-line ${toneClass} p-4 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow)]`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
        {eyebrow}
      </p>
      <h3 className="font-display mt-2 text-lg font-semibold text-ink group-hover:text-teal-deep">
        {title}
      </h3>
      <p className="mt-2 text-sm text-ink-soft">{meta}</p>
    </Link>
  );
}
