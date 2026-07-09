"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { navLinks, site } from "@/data/site";
import { useMode } from "@/lib/mode";

export function SiteHeader() {
  const pathname = usePathname();
  const { mode } = useMode();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="focus-ring group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal text-sm font-bold text-paper shadow-[0_8px_20px_rgba(13,115,119,0.35)] transition group-hover:bg-teal-deep">
            AI
          </span>
          <span className="leading-tight">
            <span className="font-display block text-base font-semibold text-ink md:text-lg">
              {site.name}
            </span>
            <span className="hidden text-xs text-ink-soft sm:block">
              {mode === "learner" ? "Guided learning mode" : "Business apply mode"}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`focus-ring rounded-full px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-teal-soft text-teal-deep"
                    : "text-ink-soft hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ModeSwitcher compact />
          <Link
            href={mode === "learner" ? "/learn" : "/business"}
            className="focus-ring hidden rounded-full bg-teal px-4 py-2 text-sm font-semibold text-paper transition hover:bg-teal-deep sm:inline-flex"
          >
            Open hub
          </Link>
        </div>
      </div>
    </header>
  );
}
