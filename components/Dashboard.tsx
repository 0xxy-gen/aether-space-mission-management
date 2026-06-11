"use client";

import { useState } from "react";
import { MILESTONES, Milestone, DocStatus } from "@/lib/milestones";
import { MilestoneCard } from "@/components/MilestoneCard";

function overallProgress(milestones: Milestone[]) {
  const all = milestones.flatMap((m) => [...m.customerDocs, ...m.rideDocs]);
  if (!all.length) return 0;
  const done = all.filter((d) => d.status === "approved" || d.status === "not_applicable").length;
  return Math.round((done / all.length) * 100);
}

function milestoneProgress(m: Milestone) {
  const docs = [...m.customerDocs, ...m.rideDocs];
  if (!docs.length) return 100;
  const done = docs.filter((d) => d.status === "approved" || d.status === "not_applicable").length;
  return Math.round((done / docs.length) * 100);
}

export function Dashboard() {
  const [milestones, setMilestones] = useState<Milestone[]>(MILESTONES);
  const [active, setActive] = useState<string>(MILESTONES[0].id);

  function handleDocChange(milestoneId: string, docId: string, status: DocStatus, party: "customer" | "ride") {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== milestoneId) return m;
        const field = party === "customer" ? "customerDocs" : "rideDocs";
        return { ...m, [field]: m[field].map((d) => (d.id === docId ? { ...d, status } : d)) };
      })
    );
  }

  function handleHardwareChange(milestoneId: string, itemIndex: number, status: DocStatus) {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== milestoneId || !m.hardware) return m;
        return { ...m, hardware: m.hardware.map((hw, i) => (i === itemIndex ? { ...hw, status } : hw)) };
      })
    );
  }

  const progress = overallProgress(milestones);
  const activeMilestone = milestones.find((m) => m.id === active)!;
  const activeIdx = milestones.findIndex((m) => m.id === active);

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden" style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}>

      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col bg-[#080808]" style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }}>

        {/* Logo */}
        <div className="px-6 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex items-baseline gap-3">
            <span className="text-white font-semibold tracking-[0.15em] uppercase text-sm" style={{ fontFamily: "var(--font-mono), monospace" }}>
              AETHER
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: "var(--font-mono), monospace", color: "rgba(255,255,255,0.3)" }}>
              MISSION
            </span>
          </div>
          <p className="mt-0.5 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-mono), monospace", color: "#00E5FF" }}>
            Launch Management
          </p>
        </div>

        {/* Progress */}
        <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] tracking-[0.3em] uppercase" style={{ fontFamily: "var(--font-mono), monospace", color: "rgba(255,255,255,0.35)" }}>
              Overall Completion
            </span>
            <span className="text-[10px]" style={{ fontFamily: "var(--font-mono), monospace", color: "#00E5FF" }}>
              {progress}%
            </span>
          </div>
          <div className="h-px bg-white/5 relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full transition-all duration-500"
              style={{ width: `${progress}%`, background: "linear-gradient(90deg, #00E5FF, rgba(0,229,255,0.3))" }}
            />
          </div>
        </div>

        {/* Milestone nav */}
        <nav className="flex-1 overflow-y-auto py-2">
          {milestones.map((m) => {
            const pct = milestoneProgress(m);
            const isActive = m.id === active;
            return (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                className="w-full text-left px-6 py-3 flex items-center gap-3 transition-colors group"
                style={{
                  borderLeft: `2px solid ${isActive ? "#00E5FF" : "transparent"}`,
                  background: isActive ? "rgba(0,229,255,0.04)" : "transparent",
                }}
              >
                <div className="flex-1 min-w-0">
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase"
                    style={{ fontFamily: "var(--font-mono), monospace", color: isActive ? "#00E5FF" : "rgba(255,255,255,0.3)" }}
                  >
                    {m.offset}
                  </p>
                  <p
                    className="text-xs mt-0.5 truncate font-light"
                    style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.45)" }}
                  >
                    {m.label}
                  </p>
                </div>
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    background: pct === 100 ? "#00E5FF" : pct > 0 ? "rgba(0,229,255,0.4)" : "rgba(255,255,255,0.1)",
                    boxShadow: pct === 100 ? "0 0 6px rgba(0,229,255,0.6)" : "none",
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <p className="text-[8px] tracking-[0.2em] uppercase leading-5" style={{ fontFamily: "var(--font-mono), monospace", color: "rgba(255,255,255,0.2)" }}>
            RIDE! LSA v2.0<br />
            T = relative to Launch
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">

        {/* Sticky header */}
        <div
          className="sticky top-0 z-10 px-8 py-4 flex items-center justify-between"
          style={{
            background: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div>
            <p className="text-[9px] tracking-[0.35em] uppercase mb-1" style={{ fontFamily: "var(--font-mono), monospace", color: "#00E5FF" }}>
              {activeMilestone.offset}
            </p>
            <h1 className="text-lg font-light tracking-wide text-white">{activeMilestone.label}</h1>
          </div>
          {/* HUD-style latency indicator */}
          <div className="text-right hidden lg:block">
            <p className="text-[8px] tracking-[0.3em] uppercase" style={{ fontFamily: "var(--font-mono), monospace", color: "#00E5FF" }}>
              Mission Status
            </p>
            <p className="text-[10px] font-light" style={{ fontFamily: "var(--font-mono), monospace", color: "rgba(255,255,255,0.4)" }}>
              {progress}% complete
            </p>
          </div>
        </div>

        {/* Cyan gradient line */}
        <div className="h-px" style={{ background: "linear-gradient(90deg, #00E5FF, transparent 60%)", opacity: 0.3 }} />

        {/* Content */}
        <div className="px-8 py-8 max-w-3xl space-y-4">
          <MilestoneCard
            milestone={activeMilestone}
            onDocChange={handleDocChange}
            onHardwareChange={handleHardwareChange}
          />

          {/* Nav buttons */}
          <div className="flex gap-3 pt-2">
            {activeIdx > 0 && (
              <button
                onClick={() => setActive(milestones[activeIdx - 1].id)}
                className="text-[10px] tracking-[0.2em] uppercase transition-colors px-4 py-2.5"
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  color: "rgba(255,255,255,0.35)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = "#00E5FF"; (e.target as HTMLElement).style.borderColor = "rgba(0,229,255,0.3)"; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.35)"; (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
              >
                ← Prev Milestone
              </button>
            )}
            {activeIdx < milestones.length - 1 && (
              <button
                onClick={() => setActive(milestones[activeIdx + 1].id)}
                className="text-[10px] tracking-[0.2em] uppercase transition-colors px-4 py-2.5"
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  color: "rgba(255,255,255,0.35)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = "#00E5FF"; (e.target as HTMLElement).style.borderColor = "rgba(0,229,255,0.3)"; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.35)"; (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
              >
                Next Milestone →
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
