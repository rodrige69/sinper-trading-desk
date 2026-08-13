"use client";

import { FocusStock, PremarketCandidate } from "@/lib/types";
import { PremarketTable } from "../PremarketTable";
import { FocusCard } from "../FocusCard";
import { AlertTriangle } from "lucide-react";

export function PremarketPanel({
  candidates,
  focusList,
  onPromote,
  onDemote,
  onTrash,
  onOpenChecklist,
  onRemoveFocus,
}: {
  candidates: PremarketCandidate[];
  focusList: FocusStock[];
  onPromote: (symbol: string) => void;
  onDemote: (symbol: string) => void;
  onTrash: (symbol: string) => void;
  onOpenChecklist: (symbol: string) => void;
  onRemoveFocus: (symbol: string) => void;
}) {
  const atLimit = focusList.length >= 4;

  return (
    <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
      <PremarketTable
        candidates={candidates}
        onPromote={onPromote}
        onDemote={onDemote}
        onTrash={onTrash}
      />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.2em] text-sniper-teal">
              TODAY A LIST
            </div>
            <div className="text-xs text-slate-500">
              Deliberately selected — max 4 names
            </div>
          </div>
          <span
            className={`font-mono-data rounded-full border px-2.5 py-1 text-[11px] font-bold ${
              atLimit
                ? "border-sniper-amber/30 bg-sniper-amber/10 text-sniper-amber"
                : "border-white/10 bg-white/[0.03] text-slate-400"
            }`}
          >
            {focusList.length}/4
          </span>
        </div>

        {atLimit && (
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-sniper-amber/20 bg-sniper-amber/[0.06] px-3 py-2 text-[11px] text-sniper-amber">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            List full. Remove a name before promoting another.
          </div>
        )}

        <div className="space-y-3">
          {focusList.map((stock) => (
            <FocusCard
              key={stock.symbol}
              stock={stock}
              onOpenChecklist={() => onOpenChecklist(stock.symbol)}
              onRemove={() => onRemoveFocus(stock.symbol)}
            />
          ))}
          {focusList.length === 0 && (
            <div className="glass rounded-2xl px-5 py-10 text-center text-sm text-slate-500">
              Promote an A-grade candidate to build today&apos;s focus list.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
