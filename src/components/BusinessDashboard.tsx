const metrics = [
  { label: "Active workflows", value: "4", hint: "HR + CS live" },
  { label: "Hours saved (30d)", value: "86", hint: "Across 8 staff" },
  { label: "Template launches", value: "12", hint: "This quarter" },
  { label: "Learning completion", value: "71%", hint: "Owner path" },
];

export function BusinessDashboard() {
  return (
    <div className="rounded-3xl border border-line bg-paper p-5 shadow-[var(--shadow)] md:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            Analytics snapshot
          </p>
          <h3 className="font-display mt-1 text-2xl font-semibold text-ink">
            Business pulse
          </h3>
        </div>
        <p className="text-sm text-ink-soft">Demo data · Pro syncs live metrics</p>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-2xl bg-mist px-4 py-4">
            <p className="text-xs font-medium text-ink-soft">{metric.label}</p>
            <p className="font-display mt-2 text-3xl font-semibold text-ink">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-ink-soft">{metric.hint}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl bg-ink px-4 py-5 text-paper">
        <svg viewBox="0 0 320 80" className="h-20 w-full" aria-hidden>
          <path
            d="M8 58 C 40 52, 55 30, 80 34 S 120 62, 150 48 S 200 18, 230 28 S 280 50, 312 22"
            fill="none"
            stroke="#5fd0d4"
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              strokeDasharray: 120,
              animation: "draw-line 2.2s ease-out both",
            }}
          />
        </svg>
        <p className="mt-2 text-sm text-white/70">
          Automation adoption trend · last 8 weeks
        </p>
      </div>
    </div>
  );
}
