"use client";

import { ChevronDown } from "lucide-react";
import { QUALITY_OPTIONS, SMOOTHNESS_OPTIONS } from "@/lib/constants";

export function AdvancedOptions() {
  return (
    <details className="group rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
      <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
        Advanced options
        <ChevronDown className="h-4 w-4 group-open:rotate-180" />
      </summary>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold">
          Base thickness
          <input
            name="baseThickness"
            type="number"
            min="1"
            defaultValue="2"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold">
          Smoothness
          <select
            name="smoothness"
            defaultValue="Medium"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80"
          >
            {SMOOTHNESS_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold">
          Detail quality
          <select
            name="quality"
            defaultValue="Medium"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80"
          >
            {QUALITY_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold dark:border-white/10 dark:bg-ink/80">
          <input name="invert" value="true" type="checkbox" className="h-4 w-4 accent-coral" />
          Invert depth
        </label>
      </div>
    </details>
  );
}
