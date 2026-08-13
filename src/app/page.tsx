"use client";

import { useEffect, useMemo, useState } from "react";
import { DeskHeader } from "@/components/DeskHeader";
import { DeskHero } from "@/components/DeskHero";
import { DeskTabs, DeskTab } from "@/components/DeskTabs";
import { PremarketPanel } from "@/components/panels/PremarketPanel";
import { OpenPanel } from "@/components/panels/OpenPanel";
import { SetupsPanel } from "@/components/panels/SetupsPanel";
import { RiskPanel } from "@/components/panels/RiskPanel";
import { ReferencePanel } from "@/components/panels/ReferencePanel";
import { ChecklistDrawer } from "@/components/ChecklistDrawer";
import { AlertToast } from "@/components/AlertToast";
import { INITIAL_CANDIDATES, MARKET_REGIME, deriveStatus, toFocusStock } from "@/lib/mock-data";
import { ChecklistState, FocusStock, PremarketCandidate } from "@/lib/types";

export default function Home() {
  const [candidates, setCandidates] = useState<PremarketCandidate[]>(INITIAL_CANDIDATES);
  const [focusList, setFocusList] = useState<FocusStock[]>(() =>
    INITIAL_CANDIDATES.filter((c) => c.grade === "A").slice(0, 4).map(toFocusStock)
  );
  const [activeTab, setActiveTab] = useState<DeskTab>("premarket");
  const [audioOn, setAudioOn] = useState(true);
  const [checklistSymbol, setChecklistSymbol] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Simulated 2M trigger event for audio/visual alert demo
  useEffect(() => {
    if (!audioOn) return;
    const entryNames = focusList.filter((s) => s.status === "ENTRY_WINDOW");
    if (entryNames.length > 0 && !toast) {
      const t = setTimeout(() => setToast(entryNames[0].symbol), 600);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusList.map((s) => s.status).join(",")]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  function promote(symbol: string) {
    setCandidates((prev) =>
      prev.map((c) => (c.symbol === symbol ? { ...c, grade: "A" } : c))
    );
    setFocusList((prev) => {
      if (prev.some((s) => s.symbol === symbol)) return prev;
      if (prev.length >= 4) return prev;
      const source = candidates.find((c) => c.symbol === symbol);
      if (!source) return prev;
      return [...prev, toFocusStock({ ...source, grade: "A" })];
    });
  }

  function demote(symbol: string) {
    setCandidates((prev) =>
      prev.map((c) => (c.symbol === symbol ? { ...c, grade: "B" } : c))
    );
    setFocusList((prev) => prev.filter((s) => s.symbol !== symbol));
  }

  function trash(symbol: string) {
    setCandidates((prev) =>
      prev.map((c) => (c.symbol === symbol ? { ...c, hidden: true } : c))
    );
    setFocusList((prev) => prev.filter((s) => s.symbol !== symbol));
  }

  function removeFocus(symbol: string) {
    setFocusList((prev) => prev.filter((s) => s.symbol !== symbol));
  }

  function toggleChecklistItem(symbol: string, key: keyof ChecklistState) {
    setFocusList((prev) =>
      prev.map((s) => {
        if (s.symbol !== symbol) return s;
        const nextChecklist = { ...s.checklist, [key]: !s.checklist[key] };
        const updated = { ...s, checklist: nextChecklist };
        return { ...updated, status: deriveStatus(updated) };
      })
    );
  }

  const checklistStock = useMemo(
    () => focusList.find((s) => s.symbol === checklistSymbol) ?? null,
    [focusList, checklistSymbol]
  );

  return (
    <div className="flex min-h-screen flex-col">
      <DeskHeader
        regime={MARKET_REGIME}
        audioOn={audioOn}
        onToggleAudio={() => setAudioOn((v) => !v)}
      />

      <DeskHero />
      <DeskTabs active={activeTab} onChange={setActiveTab} />

      <main className="mx-auto w-full max-w-[1400px] flex-1 px-6 py-8">
        {activeTab === "premarket" && (
          <PremarketPanel
            candidates={candidates}
            focusList={focusList}
            onPromote={promote}
            onDemote={demote}
            onTrash={trash}
            onOpenChecklist={setChecklistSymbol}
            onRemoveFocus={removeFocus}
          />
        )}
        {activeTab === "open" && <OpenPanel />}
        {activeTab === "setups" && <SetupsPanel />}
        {activeTab === "risk" && <RiskPanel />}
        {activeTab === "reference" && <ReferencePanel />}
      </main>

      <footer className="border-t border-white/5 px-6 py-5">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 text-[11px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>SNIPER TRADING DESK</span>
          <span>Decision support only · Rankings do not remove spread, slippage, halt or gap risk.</span>
        </div>
      </footer>

      {checklistStock && (
        <ChecklistDrawer
          stock={checklistStock}
          onClose={() => setChecklistSymbol(null)}
          onToggle={(key) => toggleChecklistItem(checklistStock.symbol, key)}
        />
      )}

      {toast && <AlertToast symbol={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
