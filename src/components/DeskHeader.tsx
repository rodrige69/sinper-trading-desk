"use client";

import { MarketRegime } from "@/lib/types";
import { Crosshair, Volume2, VolumeX, AlertCircle } from "lucide-react";
import { TickerTape } from "./TickerTape";

const REGIME_STYLES: Record<
  MarketRegime,
  { dot: string; text: string; ring: string }
> = {
  "STRONG BULL": { dot: "bg-sniper-green", text: "text-sniper-green", ring: "ring-sniper-green/30" },
  BULLISH: { dot: "bg-sniper-teal", text: "text-sniper-teal", ring: "ring-sniper-teal/30" },
  MIXED: { dot: "bg-sniper-amber", text: "text-sniper-amber", ring: "ring-sniper-amber/30" },
  BEARISH: { dot: "bg-orange-500", text: "text-orange-400", ring: "ring-orange-500/30" },
  "STRONG BEAR": { dot: "bg-sniper-red-bright", text: "text-sniper-red-bright", ring: "ring-red-500/30" },
};

export function DeskHeader({
  regime,
  audioOn,
  onToggleAudio,
}: {
  regime: MarketRegime;
  audioOn: boolean;
  onToggleAudio: () => void;
}) {
  const style = REGIME_STYLES[regime];

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#020617]/90 backdrop-blur-xl">
      <TickerTape />
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-sniper-teal/40 text-sniper-teal">
            <Crosshair className="h-4.5 w-4.5" strokeWidth={1.75} />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-[0.14em] text-white">
              SNIPER
            </div>
            <div className="text-[10px] font-medium tracking-[0.25em] text-slate-500">
              TRADING DESK
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleAudio}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-wide transition-colors ${
              audioOn
                ? "border-sniper-teal/40 bg-sniper-teal/10 text-sniper-teal"
                : "border-white/10 bg-white/[0.03] text-slate-500"
            }`}
          >
            {audioOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            AUDIO {audioOn ? "ON" : "OFF"}
          </button>

          <div
            className={`flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 ring-1 ${style.ring}`}
          >
            <span className={`h-2 w-2 rounded-full ${style.dot} shadow-[0_0_8px_currentColor]`} />
            <span className={`text-[11px] font-semibold tracking-[0.12em] ${style.text}`}>
              {regime}
            </span>
          </div>

          <div className="hidden items-center gap-1.5 text-[11px] font-mono-data text-slate-500 sm:flex">
            <ClockDisplay />
            <span>ET</span>
          </div>
        </div>
      </div>

      <EconNewsBanner />
    </header>
  );
}

function EconNewsBanner() {
  return (
    <div className="border-t border-amber-500/15 bg-amber-500/[0.06] px-6 py-1.5">
      <div className="mx-auto flex max-w-[1400px] items-center gap-2 text-[11px] text-amber-300/90">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
        <span className="font-semibold tracking-wide">8:30 AM ECON</span>
        <span className="text-amber-300/50">·</span>
        <span className="text-amber-200/70">
          Initial Jobless Claims + Core PCE release — expect volatility spike into the print. Hold size until reaction confirms.
        </span>
      </div>
    </div>
  );
}

function ClockDisplay() {
  return <span suppressHydrationWarning>{new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })}</span>;
}
