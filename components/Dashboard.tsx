"use client";

import { useState } from "react";
import { MILESTONES, Milestone, DocStatus } from "@/lib/milestones";
import { MilestoneCard } from "@/components/MilestoneCard";
import { Progress } from "@/components/ui/progress";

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
        return {
          ...m,
          [field]: m[field].map((d) => (d.id === docId ? { ...d, status } : d)),
        };
      })
    );
  }

  function handleHardwareChange(milestoneId: string, itemIndex: number, status: DocStatus) {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== milestoneId || !m.hardware) return m;
        const hardware = m.hardware.map((hw, i) => (i === itemIndex ? { ...hw, status } : hw));
        return { ...m, hardware };
      })
    );
  }

  const progress = overallProgress(milestones);

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-zinc-800 flex flex-col">
        <div className="p-5 border-b border-zinc-800">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg font-bold tracking-tight text-zinc-100">AETHER</span>
            <span className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-0.5">Mission</span>
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">Launch Management</p>
        </div>

        <div className="px-5 py-4 border-b border-zinc-800">
          <div className="flex justify-between text-xs text-zinc-500 mb-2">
            <span>Overall completion</span>
            <span className="font-mono text-blue-400">{progress}%</span>
          </div>
          <Progress value={progress} className="h-1.5 bg-zinc-800 [&>div]:bg-blue-500" />
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          {milestones.map((m) => {
            const pct = milestoneProgress(m);
            const isActive = m.id === active;
            return (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                className={`w-full text-left px-5 py-3 flex items-center gap-3 transition-colors ${
                  isActive
                    ? "bg-zinc-800/80 border-l-2 border-blue-500"
                    : "hover:bg-zinc-800/40 border-l-2 border-transparent"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-mono tracking-wide ${isActive ? "text-blue-400" : "text-zinc-500"}`}>
                    {m.offset}
                  </p>
                  <p className={`text-sm truncate mt-0.5 ${isActive ? "text-zinc-100 font-medium" : "text-zinc-400"}`}>
                    {m.label}
                  </p>
                </div>
                <div
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    pct === 100
                      ? "bg-emerald-500"
                      : pct > 0
                      ? "bg-blue-500"
                      : "bg-zinc-700"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <p className="text-xs text-zinc-600">
            Based on RIDE! LSA v2.0<br />
            <span className="text-zinc-700">All times relative to Launch (L)</span>
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-10 bg-zinc-950/90 backdrop-blur border-b border-zinc-800 px-8 py-4">
          {milestones.filter((m) => m.id === active).map((m) => (
            <div key={m.id}>
              <span className="text-xs font-mono text-blue-400 tracking-widest uppercase">{m.offset}</span>
              <h1 className="text-xl font-semibold text-zinc-100 mt-0.5">{m.label}</h1>
            </div>
          ))}
        </div>

        <div className="px-8 py-6 max-w-3xl mx-auto space-y-4">
          {milestones
            .filter((m) => m.id === active)
            .map((m) => (
              <MilestoneCard
                key={m.id}
                milestone={m}
                onDocChange={handleDocChange}
                onHardwareChange={handleHardwareChange}
              />
            ))}

          <div className="flex gap-3 pt-2">
            {milestones.findIndex((m) => m.id === active) > 0 && (
              <button
                onClick={() => {
                  const idx = milestones.findIndex((m) => m.id === active);
                  setActive(milestones[idx - 1].id);
                }}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-3 py-2 border border-zinc-800 rounded-md hover:border-zinc-600"
              >
                ← Previous milestone
              </button>
            )}
            {milestones.findIndex((m) => m.id === active) < milestones.length - 1 && (
              <button
                onClick={() => {
                  const idx = milestones.findIndex((m) => m.id === active);
                  setActive(milestones[idx + 1].id);
                }}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-3 py-2 border border-zinc-800 rounded-md hover:border-zinc-600"
              >
                Next milestone →
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
