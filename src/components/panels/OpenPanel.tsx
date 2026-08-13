"use client";

import { Zap } from "lucide-react";

const RESET_STEPS = [
  { n: 1, title: "A premarket candidate", detail: "The grade earned before 9:20 does not carry automatic entry." },
  { n: 2, title: "Observe opening impulse", detail: "Let the first move happen. No entries in the first minutes of chaos." },
  { n: 3, title: "Wait for controlled pullback", detail: "Your edge — buying the dip on a choppy day, not chasing the breakout." },
  { n: 4, title: "5M structure survives", detail: "Above VWAP, 9/20 EMA intact through the pullback." },
  { n: 5, title: "2M reorganizes + triggers", detail: "Reacceleration off the pullback low is your timing signal." },
];

const PASS_CONDITIONS = [
  "Dumps through PM support",
  "Loses VWAP and cannot reclaim",
  "Opens enormously extended",
  "Wild spread or erratic structure",
  "Conflicts with Market Condition",
];

export function OpenPanel() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sniper-teal/10 text-sniper-teal">
            <Zap className="h-4 w-4" />
          </span>
          <div>
            <div className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
              9:30 RESET
            </div>
            <h3 className="text-base font-semibold text-white">
              The open must prove the thesis
            </h3>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {RESET_STEPS.map((step) => (
            <div
              key={step.n}
              className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono-data text-xs font-bold text-sniper-teal">
                  {step.n}
                </span>
                <span className="text-sm font-semibold text-slate-200">
                  {step.title}
                </span>
              </div>
              <div className="mt-1 pl-6 text-xs text-slate-500">{step.detail}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl border-red-500/15 p-6">
        <div className="text-[10px] font-semibold tracking-[0.18em] text-sniper-red-bright">
          IMMEDIATE PASS
        </div>
        <h3 className="mt-1 text-base font-semibold text-white">
          Do not negotiate with these
        </h3>

        <div className="mt-5 space-y-2">
          {PASS_CONDITIONS.map((cond) => (
            <div
              key={cond}
              className="flex items-center gap-2.5 rounded-xl border border-sniper-red-bright/15 bg-sniper-red-bright/[0.04] px-4 py-3"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sniper-red-bright" />
              <span className="text-sm text-slate-300">{cond}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-sniper-teal/20 bg-sniper-teal/[0.05] px-4 py-3.5">
          <div className="text-xs leading-relaxed text-slate-300">
            <span className="font-semibold text-sniper-teal">Your edge:</span>{" "}
            instead of chasing the opening breakout, an A-name stays on the
            list while you wait for opening impulse → controlled pullback →
            5M structure survives → 2M reacceleration trigger.
          </div>
        </div>
      </div>
    </div>
  );
}
