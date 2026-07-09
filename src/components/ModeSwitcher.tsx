"use client";

import { useMode } from "@/lib/mode";

export function ModeSwitcher({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useMode();

  return (
    <div
      className={`inline-flex items-center rounded-full bg-ink/5 p-1 ${compact ? "text-xs" : "text-sm"}`}
      role="group"
      aria-label="Switch profile mode"
    >
      <button
        type="button"
        className={`focus-ring rounded-full px-3 py-1.5 font-medium transition ${
          mode === "learner"
            ? "bg-paper text-teal shadow-sm"
            : "text-ink-soft hover:text-ink"
        }`}
        onClick={() => setMode("learner")}
        aria-pressed={mode === "learner"}
      >
        Learner
      </button>
      <button
        type="button"
        className={`focus-ring rounded-full px-3 py-1.5 font-medium transition ${
          mode === "business"
            ? "bg-paper text-teal shadow-sm"
            : "text-ink-soft hover:text-ink"
        }`}
        onClick={() => setMode("business")}
        aria-pressed={mode === "business"}
      >
        Business
      </button>
    </div>
  );
}
