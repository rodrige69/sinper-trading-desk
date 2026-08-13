"use client";

import { LayoutGrid, ListFilter, ArrowUpDown, Bell } from "lucide-react";

const REFERENCE_ITEMS = [
  { icon: ListFilter, label: "Scanner", value: "SNIPER PM MOMENTUM" },
  { icon: LayoutGrid, label: "Column Set", value: "SNIPER PREMARKET" },
  { icon: ArrowUpDown, label: "Sort", value: "PM Rank ↓" },
  { icon: Bell, label: "Watchlist", value: "TODAY A LIST (manual)" },
];

const ALERT_RULES = [
  "PM high breakout",
  "Pullback into / reclaim of VWAP",
  "Specific support / retest level",
  "Custom study condition (later)",
];

export function ReferencePanel() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="glass rounded-2xl p-6">
        <div className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
          THINKORSWIM WORKSPACE
        </div>
        <h3 className="mt-1 text-base font-semibold text-white">
          Premarket setup, 7:00 – 9:20 AM
        </h3>

        <div className="mt-5 space-y-2.5">
          {REFERENCE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sniper-teal/10 text-sniper-teal">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[10px] font-medium tracking-[0.1em] text-slate-500">
                    {item.label.toUpperCase()}
                  </div>
                  <div className="font-mono-data text-sm font-semibold text-slate-200">
                    {item.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 text-xs leading-relaxed text-slate-500">
          Columns: <span className="text-slate-300">Symbol | % Change | PM Rank | PM Volume | PM Location</span>.
          Hold the few names you&apos;ve deliberately selected here — not
          every dynamic scan result.
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
          ALERTS — A LIST ONLY
        </div>
        <h3 className="mt-1 text-base font-semibold text-white">
          2–4 names, not the whole scanner
        </h3>

        <div className="mt-5 space-y-2">
          {ALERT_RULES.map((rule) => (
            <div
              key={rule}
              className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sniper-teal" />
              <span className="text-sm text-slate-300">{rule}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-sniper-red-bright/15 bg-sniper-red-bright/[0.04] px-4 py-3.5 text-xs leading-relaxed text-slate-300">
          Do <span className="font-semibold text-sniper-red-bright">not</span> set
          twenty alerts across the whole PM scanner. That simply creates
          another form of noise.
        </div>
      </div>
    </div>
  );
}
