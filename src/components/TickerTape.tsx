"use client";

import { TICKER_SEED } from "@/lib/mock-data";
import { ArrowDown, ArrowUp } from "lucide-react";

export function TickerTape() {
  const items = [...TICKER_SEED, ...TICKER_SEED];

  return (
    <div className="relative overflow-hidden border-b border-white/5 bg-black/40">
      <div className="flex animate-ticker whitespace-nowrap py-1.5">
        {items.map((item, i) => {
          const up = item.pct >= 0;
          return (
            <div
              key={`${item.symbol}-${i}`}
              className="flex items-center gap-1.5 px-5 text-xs font-mono-data"
            >
              <span className="font-semibold text-slate-300">{item.symbol}</span>
              <span className="text-slate-500">{item.price.toFixed(2)}</span>
              <span
                className={`flex items-center gap-0.5 ${
                  up ? "text-sniper-green" : "text-sniper-red-bright"
                }`}
              >
                {up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                {Math.abs(item.pct).toFixed(2)}%
              </span>
              <span className="text-white/10 pl-4">|</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
