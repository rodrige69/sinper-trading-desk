"use client";

export type DeskTab = "premarket" | "open" | "setups" | "risk" | "reference";

const TABS: { id: DeskTab; label: string }[] = [
  { id: "premarket", label: "Premarket" },
  { id: "open", label: "The Open" },
  { id: "setups", label: "Setups" },
  { id: "risk", label: "Risk" },
  { id: "reference", label: "Reference" },
];

export function DeskTabs({
  active,
  onChange,
}: {
  active: DeskTab;
  onChange: (t: DeskTab) => void;
}) {
  return (
    <div className="border-b border-white/5 px-6">
      <div className="mx-auto flex max-w-[1400px] gap-6 overflow-x-auto">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`relative shrink-0 py-3.5 text-sm font-medium transition-colors ${
                isActive ? "text-white" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-sniper-teal" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
