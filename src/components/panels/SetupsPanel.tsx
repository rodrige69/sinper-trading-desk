"use client";

const FUNNEL = [
  { time: "7:00 – 9:00", title: "Scan broadly", detail: "Observe. No need to commit." },
  { time: "9:00 – 9:20", title: "Sort PM Rank, start grading", detail: "Promote the best to TODAY A LIST." },
  { time: "9:20 – 9:28", title: "Cut to 2–4 names", detail: "Check the Daily and important PM levels. Set alerts." },
  { time: "9:30 – 9:40", title: "Mostly observe", detail: "Let opening volatility tell you which candidates hold up." },
  { time: "After structure appears", title: "Sniper Prime + 5M + 2M", detail: "5M confirmation, 2M execution." },
];

const A_GRADE_REQUIREMENTS = [
  { label: "PM Rank", want: "Preferably 70+" },
  { label: "PM Volume", want: "Preferably 100+, stronger at 150+" },
  { label: "PM Location", want: "NEAR HIGH or MID HIGH" },
  { label: "Gap", want: "Meaningful, but not enough alone" },
  { label: "Chart structure", want: "Orderly trend/base, not one vertical spike" },
  { label: "Liquidity", want: "Enough activity for clean execution" },
  { label: "Daily chart", want: "Room before major resistance" },
  { label: "Premarket level", want: "Clear PM high / breakout / support level" },
];

export function SetupsPanel() {
  return (
    <div className="space-y-5">
      <div className="glass rounded-2xl p-6">
        <div className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
          MORNING DECISION FUNNEL
        </div>
        <h3 className="mt-1 text-base font-semibold text-white">
          Run this every day
        </h3>

        <div className="mt-5 space-y-0">
          {FUNNEL.map((step, i) => (
            <div key={step.time} className="relative flex gap-4 pb-6 last:pb-0">
              {i < FUNNEL.length - 1 && (
                <span className="absolute left-[5px] top-3 h-full w-px bg-white/10" />
              )}
              <span className="relative mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-sniper-teal ring-4 ring-sniper-teal/10" />
              <div>
                <div className="font-mono-data text-[11px] font-semibold text-sniper-teal">
                  {step.time}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-slate-200">
                  {step.title}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">{step.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
          HOW A STOCK EARNS THE A LIST
        </div>
        <h3 className="mt-1 text-base font-semibold text-white">
          Before 9:20, want most of these present
        </h3>

        <div className="mt-5 overflow-hidden rounded-xl border border-white/8">
          {A_GRADE_REQUIREMENTS.map((req, i) => (
            <div
              key={req.label}
              className={`flex items-center justify-between px-4 py-3 text-sm ${
                i % 2 === 0 ? "bg-white/[0.015]" : ""
              }`}
            >
              <span className="font-medium text-slate-300">{req.label}</span>
              <span className="text-right text-xs text-slate-500">{req.want}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-sniper-amber/20 bg-sniper-amber/[0.05] px-4 py-3 text-xs leading-relaxed text-slate-300">
          A huge percentage gainer with poor PM volume or sitting near the
          bottom of its PM range is <span className="font-semibold text-sniper-amber">not an A trade</span> merely
          because it is moving.
        </div>
      </div>
    </div>
  );
}
