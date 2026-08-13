"use client";

import { Zap } from "lucide-react";

export function AlertToast({
  symbol,
  onDismiss,
}: {
  symbol: string;
  onDismiss: () => void;
}) {
  return (
    <div className="fixed top-24 left-1/2 z-[60] w-[92%] max-w-sm animate-toast-in">
      <button
        onClick={onDismiss}
        className="flex w-full items-center gap-3 rounded-xl border border-sniper-green/40 bg-[#051912]/95 px-4 py-3 text-left shadow-[0_0_30px_rgba(34,197,94,0.25)] backdrop-blur-xl"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sniper-green/15 text-sniper-green animate-pulse-glow">
          <Zap className="h-4.5 w-4.5" strokeWidth={2.25} />
        </span>
        <span>
          <div className="font-mono-data text-sm font-bold text-sniper-green">
            {symbol} · 2M TRIGGER
          </div>
          <div className="text-xs text-slate-400">
            Controlled pullback reaccelerated — entry window active
          </div>
        </span>
      </button>
    </div>
  );
}
