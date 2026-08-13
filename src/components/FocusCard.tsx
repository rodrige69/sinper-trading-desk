"use client";

import { FocusStock } from "@/lib/types";
import { StatusBadge, STATUS_EDGE_COLOR } from "./StatusBadge";
import { ArrowDownRight, ArrowUpRight, ListChecks, X } from "lucide-react";

export function FocusCard({
  stock,
  onOpenChecklist,
  onRemove,
}: {
  stock: FocusStock;
  onOpenChecklist: () => void;
  onRemove: () => void;
}) {
  const up = stock.pctChange >= 0;
  const checksPassed = Object.values(stock.checklist).filter(Boolean).length;

  return (
    <div className="glass-strong relative overflow-hidden rounded-2xl">
      <span
        className={`absolute inset-y-0 left-0 w-1 ${STATUS_EDGE_COLOR[stock.status]}`}
      />

      <div className="p-5 pl-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono-data text-xl font-bold text-white">
                {stock.symbol}
              </span>
              <span
                className={`flex items-center gap-0.5 font-mono-data text-xs font-semibold ${
                  up ? "text-sniper-green" : "text-sniper-red-bright"
                }`}
              >
                {up ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {Math.abs(stock.pctChange).toFixed(2)}%
              </span>
            </div>
            <div className="font-mono-data text-sm text-slate-400">
              ${stock.price.toFixed(2)}
            </div>
          </div>
          <button
            onClick={onRemove}
            className="rounded-md p-1 text-slate-600 transition-colors hover:text-slate-300"
            aria-label={`Remove ${stock.symbol} from A List`}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-3">
          <StatusBadge status={stock.status} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
          <StatRow label="PM RANK" value={stock.pmRank} valueClass="text-slate-200" />
          <StatRow
            label="VWAP"
            value={stock.vwapRelation}
            valueClass={
              stock.vwapRelation === "ABOVE" ? "text-sniper-green" : "text-sniper-red-bright"
            }
          />
          <StatRow
            label="ATR FROM VWAP"
            value={`${stock.atrFromVwap.toFixed(2)}x`}
            valueClass={stock.atrFromVwap >= 1.5 ? "text-sniper-red-bright" : "text-slate-200"}
          />
          <StatRow
            label="9/20 EMA"
            value={stock.emaIntact ? "INTACT" : "BROKEN"}
            valueClass={stock.emaIntact ? "text-sniper-green" : "text-sniper-red-bright"}
          />
          <StatRow label="PM HIGH" value={`$${stock.pmHigh.toFixed(2)}`} valueClass="text-slate-200" />
          <StatRow label="PM SUPPORT" value={`$${stock.pmSupport.toFixed(2)}`} valueClass="text-slate-200" />
        </div>

        <button
          onClick={onOpenChecklist}
          className="mt-4 flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-sniper-teal/30 hover:bg-sniper-teal/[0.06] hover:text-sniper-teal"
        >
          <span className="flex items-center gap-2">
            <ListChecks className="h-3.5 w-3.5" />
            Pre-Buy Checklist
          </span>
          <span className="font-mono-data text-[11px] text-slate-500">
            {checksPassed}/5
          </span>
        </button>
      </div>
    </div>
  );
}

function StatRow({
  label,
  value,
  valueClass,
}: {
  label: string;
  value: string | number;
  valueClass?: string;
}) {
  return (
    <div className="rounded-md bg-white/[0.02] px-2.5 py-1.5">
      <div className="text-[9px] font-medium tracking-[0.1em] text-slate-500">
        {label}
      </div>
      <div className={`font-mono-data mt-0.5 text-[13px] font-semibold ${valueClass}`}>
        {value}
      </div>
    </div>
  );
}
