"use client";

import { ChecklistState, FocusStock } from "@/lib/types";
import { CheckCircle2, Target, X } from "lucide-react";
import { useEffect } from "react";

const CHECKLIST_ITEMS: {
  key: keyof ChecklistState;
  label: string;
  detail: string;
}[] = [
  {
    key: "marketEnvironment",
    label: "Market environment supportive",
    detail: "MarketCondition dashboard reads BULLISH or better",
  },
  {
    key: "dailyRoom",
    label: "Daily chart has room",
    detail: "No major resistance overhead before the next level",
  },
  {
    key: "fiveMinPermission",
    label: "5M chart gives permission",
    detail: "Above VWAP, 9/20 EMA intact",
  },
  {
    key: "twoMinTrigger",
    label: "2M chart trigger confirmed",
    detail: "Controlled pullback → reacceleration",
  },
  {
    key: "extensionCheck",
    label: "Extension check",
    detail: "Less than 1.5 ATR from VWAP",
  },
];

export function ChecklistDrawer({
  stock,
  onClose,
  onToggle,
}: {
  stock: FocusStock;
  onClose: () => void;
  onToggle: (key: keyof ChecklistState) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const allChecked = Object.values(stock.checklist).every(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        aria-label="Close checklist"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-md animate-fade-up glass-strong rounded-t-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.2em] text-slate-500">
              10-SECOND VALIDATION
            </div>
            <h3 className="mt-0.5 font-mono-data text-lg font-bold text-white">
              {stock.symbol} PRE-BUY CHECK
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 transition-colors hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-2 overflow-y-auto px-5 py-4">
          {CHECKLIST_ITEMS.map((item) => {
            const checked = stock.checklist[item.key];
            return (
              <button
                key={item.key}
                onClick={() => onToggle(item.key)}
                className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                  checked
                    ? "border-sniper-green/30 bg-sniper-green/[0.07]"
                    : "border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
                    checked
                      ? "justify-end border-sniper-green/50 bg-sniper-green/25"
                      : "justify-start border-white/15 bg-white/5"
                  }`}
                >
                  <span
                    className={`m-0.5 h-3.5 w-3.5 rounded-full transition-colors ${
                      checked ? "bg-sniper-green" : "bg-slate-500"
                    }`}
                  />
                </span>
                <span>
                  <div
                    className={`text-sm font-semibold ${
                      checked ? "text-sniper-green" : "text-slate-200"
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{item.detail}</div>
                </span>
              </button>
            );
          })}
        </div>

        <div className="border-t border-white/5 px-5 py-4">
          {allChecked ? (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-sniper-green/40 bg-sniper-green/10 py-3 text-sm font-bold tracking-[0.08em] text-sniper-green animate-pulse-glow">
              <CheckCircle2 className="h-4 w-4" />
              EXECUTE PLAY
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] py-3 text-sm font-medium tracking-[0.04em] text-slate-500">
              <Target className="h-4 w-4" />
              {5 - Object.values(stock.checklist).filter(Boolean).length} condition(s) remaining
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
