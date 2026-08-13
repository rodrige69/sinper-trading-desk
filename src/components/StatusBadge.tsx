"use client";

import { TradeStatus } from "@/lib/types";
import { Crosshair, Flame, Hourglass, Radar } from "lucide-react";

const STATUS_CONFIG: Record<
  TradeStatus,
  { label: string; icon: React.ElementType; classes: string; dot: string }
> = {
  WAIT: {
    label: "WAIT",
    icon: Hourglass,
    classes: "border-slate-500/25 bg-slate-500/[0.06] text-slate-400",
    dot: "bg-slate-500",
  },
  SETTING_UP: {
    label: "SETTING UP",
    icon: Radar,
    classes: "border-sniper-amber/35 bg-sniper-amber/10 text-sniper-amber",
    dot: "bg-sniper-amber",
  },
  ENTRY_WINDOW: {
    label: "ENTRY WINDOW",
    icon: Crosshair,
    classes: "border-sniper-green/40 bg-sniper-green/10 text-sniper-green animate-pulse-glow",
    dot: "bg-sniper-green",
  },
  CHASE: {
    label: "CHASE — DO NOT ENTER",
    icon: Flame,
    classes: "border-sniper-red-bright/40 bg-sniper-red-bright/10 text-sniper-red-bright",
    dot: "bg-sniper-red-bright",
  },
};

export function StatusBadge({ status }: { status: TradeStatus }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] ${cfg.classes}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      <Icon className="h-3 w-3" strokeWidth={2.25} />
      {cfg.label}
    </span>
  );
}

export const STATUS_EDGE_COLOR: Record<TradeStatus, string> = {
  WAIT: "bg-slate-600",
  SETTING_UP: "bg-sniper-amber",
  ENTRY_WINDOW: "bg-sniper-green shadow-[0_0_12px_2px_rgba(34,197,94,0.5)]",
  CHASE: "bg-sniper-red-bright shadow-[0_0_12px_2px_rgba(244,63,94,0.4)]",
};
