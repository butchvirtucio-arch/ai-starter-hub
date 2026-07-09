"use client";

import { useMemo, useState } from "react";

function currency(value: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function RoiCalculator() {
  const [staff, setStaff] = useState(8);
  const [hours, setHours] = useState(6);
  const [wage, setWage] = useState(250);
  const [automation, setAutomation] = useState(40);

  const result = useMemo(() => {
    const weeklyHoursSaved = staff * hours * (automation / 100);
    const weeklyValue = weeklyHoursSaved * wage;
    const monthlyValue = weeklyValue * 4.3;
    const annualValue = weeklyValue * 52;
    return { weeklyHoursSaved, weeklyValue, monthlyValue, annualValue };
  }, [staff, hours, wage, automation]);

  return (
    <div className="grid gap-6 rounded-3xl border border-line bg-paper p-5 shadow-[var(--shadow)] md:grid-cols-2 md:p-8">
      <div className="space-y-5">
        <Field
          label="Team members using AI"
          value={staff}
          min={1}
          max={200}
          onChange={setStaff}
        />
        <Field
          label="Repetitive hours / person / week"
          value={hours}
          min={1}
          max={40}
          onChange={setHours}
        />
        <Field
          label="Loaded hourly cost (PHP)"
          value={wage}
          min={100}
          max={2000}
          step={25}
          onChange={setWage}
        />
        <Field
          label="Expected automation %"
          value={automation}
          min={5}
          max={80}
          step={5}
          onChange={setAutomation}
        />
      </div>

      <div className="flex flex-col justify-between rounded-2xl bg-ink px-5 py-6 text-paper">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
            Estimated value
          </p>
          <p className="font-display mt-3 text-4xl font-semibold">
            {currency(result.monthlyValue)}
          </p>
          <p className="mt-1 text-sm text-white/65">potential monthly savings</p>
        </div>
        <dl className="mt-8 grid gap-3 text-sm">
          <div className="flex justify-between border-t border-white/10 pt-3">
            <dt className="text-white/60">Hours saved / week</dt>
            <dd className="font-semibold">{result.weeklyHoursSaved.toFixed(1)}h</dd>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-3">
            <dt className="text-white/60">Weekly value</dt>
            <dd className="font-semibold">{currency(result.weeklyValue)}</dd>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-3">
            <dt className="text-white/60">Annual value</dt>
            <dd className="font-semibold">{currency(result.annualValue)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-xs leading-relaxed text-white/50">
          Illustrative only—use with your actual wages and process times. Pair
          with a quick-start template to validate in one workflow.
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-ink">{label}</span>
        <span className="rounded-full bg-teal-soft px-2.5 py-0.5 text-xs font-semibold text-teal-deep">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-teal"
      />
    </label>
  );
}
