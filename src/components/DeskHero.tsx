"use client";

export function DeskHero() {
  return (
    <div className="border-b border-white/5 px-6 py-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.25em] text-sniper-teal">
              TODAY&apos;S OPERATING RULE
            </div>
            <h1 className="mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Fewer names.
              <br />
              <span className="text-sniper-teal">Better trades.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Find the easiest high-quality trade to execute correctly. Missing
              a move is acceptable. Chasing is not.
            </p>
          </div>

          <div className="glass rounded-xl px-5 py-4 lg:min-w-[340px]">
            <div className="text-[10px] font-semibold tracking-[0.2em] text-slate-500">
              DECISION HIERARCHY
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono-data text-xs font-semibold text-slate-300">
              {["MARKET", "SCANNER", "DAILY", "5M", "2M", "ENTRY"].map((s, i, arr) => (
                <span key={s} className="flex items-center gap-1.5">
                  <span className={i === arr.length - 1 ? "text-sniper-teal" : ""}>
                    {s}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="text-slate-600">›</span>
                  )}
                </span>
              ))}
            </div>
            <div className="mt-2.5 text-xs font-medium text-sniper-teal">
              5M gives permission. 2M gives timing.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
