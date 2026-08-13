"use client";

import { PremarketCandidate, PMLocation } from "@/lib/types";
import { ArrowDownRight, ArrowUpRight, Trash2 } from "lucide-react";

const LOCATION_STYLES: Record<PMLocation, string> = {
  "NEAR HIGH": "text-sniper-green",
  "MID HIGH": "text-sniper-teal",
  "MID RANGE": "text-slate-400",
  "MID LOW": "text-sniper-amber",
  "NEAR LOW": "text-sniper-red-bright",
};

const GRADE_PILL: Record<string, string> = {
  A: "bg-sniper-green/15 text-sniper-green border-sniper-green/30",
  B: "bg-sniper-amber/15 text-sniper-amber border-sniper-amber/30",
  C: "bg-slate-500/15 text-slate-500 border-slate-500/30",
};

export function PremarketTable({
  candidates,
  onPromote,
  onDemote,
  onTrash,
}: {
  candidates: PremarketCandidate[];
  onPromote: (symbol: string) => void;
  onDemote: (symbol: string) => void;
  onTrash: (symbol: string) => void;
}) {
  const visible = candidates.filter((c) => !c.hidden);

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.2em] text-slate-500">
            07:00 – 09:20 · PREMARKET FILTER
          </div>
          <h2 className="mt-0.5 text-sm font-semibold text-white">
            SNIPER PM MOMENTUM
          </h2>
        </div>
        <div className="text-right">
          <div className="text-[10px] tracking-[0.15em] text-slate-500">CANDIDATES</div>
          <div className="font-mono-data text-lg font-semibold text-white">
            {visible.length}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 text-[10px] font-semibold tracking-[0.12em] text-slate-500">
              <th className="px-5 py-2.5">SYMBOL</th>
              <th className="px-3 py-2.5">% CHANGE</th>
              <th className="px-3 py-2.5">PM RANK</th>
              <th className="px-3 py-2.5">PM VOLUME</th>
              <th className="px-3 py-2.5">PM LOCATION</th>
              <th className="px-3 py-2.5">GRADE</th>
              <th className="px-5 py-2.5 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((c) => {
              const up = c.pctChange >= 0;
              return (
                <tr
                  key={c.symbol}
                  className="border-b border-white/[0.03] text-sm transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-3">
                    <div className="font-mono-data font-semibold text-white">
                      {c.symbol}
                    </div>
                    <div className="font-mono-data text-[11px] text-slate-500">
                      ${c.price.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`flex items-center gap-1 font-mono-data font-medium ${
                        up ? "text-sniper-green" : "text-sniper-red-bright"
                      }`}
                    >
                      {up ? (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowDownRight className="h-3.5 w-3.5" />
                      )}
                      {Math.abs(c.pctChange).toFixed(2)}%
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <RankBar value={c.pmRank} />
                  </td>
                  <td className="px-3 py-3 font-mono-data text-slate-300">
                    {c.pmVolume}%
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`text-xs font-medium ${LOCATION_STYLES[c.pmLocation]}`}
                    >
                      {c.pmLocation}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${GRADE_PILL[c.grade]}`}
                    >
                      {c.grade}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onPromote(c.symbol)}
                        disabled={c.grade === "A"}
                        className="rounded-md border border-sniper-green/25 bg-sniper-green/[0.06] px-2 py-1 text-[10px] font-semibold tracking-wide text-sniper-green transition-colors hover:bg-sniper-green/15 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        PROMOTE
                      </button>
                      <button
                        onClick={() => onDemote(c.symbol)}
                        disabled={c.grade === "B"}
                        className="rounded-md border border-sniper-amber/25 bg-sniper-amber/[0.06] px-2 py-1 text-[10px] font-semibold tracking-wide text-sniper-amber transition-colors hover:bg-sniper-amber/15 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        DEMOTE
                      </button>
                      <button
                        onClick={() => onTrash(c.symbol)}
                        className="rounded-md border border-white/10 bg-white/[0.02] p-1.5 text-slate-500 transition-colors hover:border-sniper-red-bright/30 hover:text-sniper-red-bright"
                        aria-label={`Remove ${c.symbol}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                  No candidates left in the scan. Fewer names — that&apos;s the point.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RankBar({ value }: { value: number }) {
  const color =
    value >= 70 ? "bg-sniper-green" : value >= 50 ? "bg-sniper-amber" : "bg-sniper-red-bright";
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono-data w-7 text-slate-300">{value}</span>
      <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/5">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}
