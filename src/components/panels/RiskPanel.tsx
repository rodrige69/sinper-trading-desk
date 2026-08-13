"use client";

import { ShieldAlert } from "lucide-react";

export function RiskPanel() {
  return (
    <div className="glass mx-auto max-w-2xl rounded-2xl p-8 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sniper-red-bright/10 text-sniper-red-bright">
        <ShieldAlert className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-white">
        No ranking removes execution risk
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        No ranking or label eliminates gap, liquidity, or execution risk —
        particularly in premarket and fast-moving stocks. Size should remain
        based on the distance to a technically valid stop, rather than how
        high the score looks.
      </p>

      <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
        <div className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3.5">
          <div className="text-[10px] font-semibold tracking-[0.15em] text-slate-500">
            SIZE BY
          </div>
          <div className="mt-1 text-sm font-medium text-slate-200">
            Distance to technically valid stop
          </div>
        </div>
        <div className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3.5">
          <div className="text-[10px] font-semibold tracking-[0.15em] text-slate-500">
            NOT BY
          </div>
          <div className="mt-1 text-sm font-medium text-slate-200">
            How high the score looks
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-sniper-teal/20 bg-sniper-teal/[0.05] px-4 py-3.5 text-sm text-slate-300">
        Take <span className="font-semibold text-sniper-teal">one excellent pullback trade</span> over
        five mediocre breakouts.
      </div>
    </div>
  );
}
