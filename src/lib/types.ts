export type Grade = "A" | "B" | "C";

export type PMLocation =
  | "NEAR HIGH"
  | "MID HIGH"
  | "MID RANGE"
  | "MID LOW"
  | "NEAR LOW";

export type TradeStatus = "WAIT" | "SETTING_UP" | "ENTRY_WINDOW" | "CHASE";

export type MarketRegime =
  | "STRONG BULL"
  | "BULLISH"
  | "MIXED"
  | "BEARISH"
  | "STRONG BEAR";

export interface PremarketCandidate {
  symbol: string;
  price: number;
  pctChange: number;
  pmRank: number; // 0-100
  pmVolume: number; // relative volume score, e.g. 100 = avg baseline
  pmLocation: PMLocation;
  grade: Grade;
  hidden?: boolean;
}

export interface ChecklistState {
  marketEnvironment: boolean;
  dailyRoom: boolean;
  fiveMinPermission: boolean;
  twoMinTrigger: boolean;
  extensionCheck: boolean;
}

export interface FocusStock extends PremarketCandidate {
  status: TradeStatus;
  vwapRelation: "ABOVE" | "AT" | "BELOW";
  emaIntact: boolean;
  atrFromVwap: number;
  pmHigh: number;
  pmSupport: number;
  checklist: ChecklistState;
  lastTrigger?: string; // timestamp label
}

export const EMPTY_CHECKLIST: ChecklistState = {
  marketEnvironment: false,
  dailyRoom: false,
  fiveMinPermission: false,
  twoMinTrigger: false,
  extensionCheck: false,
};
