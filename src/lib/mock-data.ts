import { ChecklistState, FocusStock, MarketRegime, PremarketCandidate } from "./types";

export const INITIAL_CANDIDATES: PremarketCandidate[] = [
  { symbol: "MUU", price: 28.53, pctChange: 9.82, pmRank: 84, pmVolume: 168, pmLocation: "NEAR HIGH", grade: "A" },
  { symbol: "SOXL", price: 142.16, pctChange: 6.89, pmRank: 77, pmVolume: 152, pmLocation: "MID HIGH", grade: "A" },
  { symbol: "LINT", price: 121.81, pctChange: 6.75, pmRank: 71, pmVolume: 134, pmLocation: "NEAR HIGH", grade: "A" },
  { symbol: "NVDQ", price: 8.96, pctChange: -6.23, pmRank: 62, pmVolume: 450, pmLocation: "MID LOW", grade: "B" },
  { symbol: "BITX", price: 11.77, pctChange: 4.10, pmRank: 58, pmVolume: 200, pmLocation: "MID RANGE", grade: "B" },
  { symbol: "METU", price: 20.45, pctChange: -6.75, pmRank: 34, pmVolume: 90, pmLocation: "NEAR LOW", grade: "C" },
  { symbol: "SOXS", price: 40.97, pctChange: -6.95, pmRank: 29, pmVolume: 61, pmLocation: "NEAR LOW", grade: "C" },
  { symbol: "DUST", price: 40.76, pctChange: 2.15, pmRank: 51, pmVolume: 120, pmLocation: "MID RANGE", grade: "B" },
];

export function toFocusStock(c: PremarketCandidate): FocusStock {
  const checklist: ChecklistState = {
    marketEnvironment: c.grade === "A",
    dailyRoom: c.pmRank >= 65,
    fiveMinPermission: false,
    twoMinTrigger: false,
    extensionCheck: c.pmLocation === "NEAR HIGH" || c.pmLocation === "MID HIGH",
  };

  return {
    ...c,
    status: "WAIT",
    vwapRelation: c.pmLocation === "NEAR HIGH" ? "ABOVE" : "BELOW",
    emaIntact: c.pmRank >= 60,
    atrFromVwap: Number((((Math.abs(c.pctChange) * 0.18 + c.pmRank * 0.012) % 2.2)).toFixed(2)),
    pmHigh: Number((c.price * 1.015).toFixed(2)),
    pmSupport: Number((c.price * 0.978).toFixed(2)),
    checklist,
  };
}

export function deriveStatus(stock: FocusStock): FocusStock["status"] {
  const { checklist, atrFromVwap, vwapRelation, emaIntact } = stock;

  // CHASE: extended beyond 1.5 ATR, or lost VWAP/EMA structure entirely
  if (atrFromVwap >= 1.5 && checklist.twoMinTrigger === false) {
    return "CHASE";
  }
  if (vwapRelation === "BELOW" && !emaIntact) {
    return "CHASE";
  }

  const checksPassed = Object.values(checklist).filter(Boolean).length;

  if (checksPassed === 5) return "ENTRY_WINDOW";
  if (checksPassed >= 2) return "SETTING_UP";
  return "WAIT";
}

export const TICKER_SEED: { symbol: string; price: number; pct: number }[] = [
  { symbol: "SPY", price: 601.42, pct: 0.73 },
  { symbol: "QQQ", price: 522.18, pct: 1.05 },
  { symbol: "IWM", price: 221.36, pct: -0.31 },
  { symbol: "TLT", price: 88.94, pct: -0.18 },
  { symbol: "VIX", price: 14.62, pct: -3.42 },
];

export const MARKET_REGIME: MarketRegime = "BULLISH";
