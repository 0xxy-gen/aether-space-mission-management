"use client";

import { useState } from "react";
import { Milestone, Document, DocStatus } from "@/lib/milestones";
import { DocRow } from "@/components/DocRow";

interface Props {
  milestone: Milestone;
  onDocChange: (milestoneId: string, docId: string, status: DocStatus, party: "customer" | "ride") => void;
  onHardwareChange: (milestoneId: string, itemIndex: number, status: DocStatus) => void;
}

type Tab = "customer" | "hardware" | "ride";

const HARDWARE_STATUS_LABELS: Record<DocStatus, string> = {
  pending: "Pending",
  submitted: "Submitted",
  approved: "Delivered",
  not_applicable: "N/A",
};

const DOC_CYCLE: DocStatus[] = ["pending", "submitted", "approved", "not_applicable"];

function completionRate(docs: Document[]) {
  if (!docs.length) return null;
  const done = docs.filter((d) => d.status === "approved" || d.status === "not_applicable").length;
  return Math.round((done / docs.length) * 100);
}

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-[9px] tracking-[0.25em] uppercase px-4 py-2.5 transition-colors"
      style={{
        fontFamily: "var(--font-mono), monospace",
        color: active ? "#00E5FF" : "rgba(255,255,255,0.3)",
        borderBottom: active ? "1px solid #00E5FF" : "1px solid transparent",
      }}
    >
      {label}
    </button>
  );
}

export function MilestoneCard({ milestone, onDocChange, onHardwareChange }: Props) {
  const hasCustomer = milestone.customerDocs.length > 0;
  const hasHardware = (milestone.hardware?.length ?? 0) > 0;
  const hasRide = milestone.rideDocs.length > 0;

  const defaultTab: Tab = hasCustomer ? "customer" : hasHardware ? "hardware" : "ride";
  const [tab, setTab] = useState<Tab>(defaultTab);

  const customerRate = completionRate(milestone.customerDocs);
  const rideRate = completionRate(milestone.rideDocs);
  const allDocs = [...milestone.customerDocs, ...milestone.rideDocs];
  const overallRate = completionRate(allDocs);

  return (
    <div
      style={{
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(15px)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Card header */}
      <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[9px] tracking-[0.35em] uppercase mb-1" style={{ fontFamily: "var(--font-mono), monospace", color: "#00E5FF" }}>
              {milestone.offset}
            </p>
            <h2 className="text-sm font-light text-white tracking-wide">{milestone.label}</h2>
          </div>
          {overallRate !== null && (
            <span
              className="text-[10px] mt-0.5"
              style={{
                fontFamily: "var(--font-mono), monospace",
                color: overallRate === 100 ? "#00E5FF" : "rgba(255,255,255,0.3)",
              }}
            >
              {overallRate === 100 ? "✓ COMPLETE" : `${overallRate}%`}
            </span>
          )}
        </div>
        {overallRate !== null && (
          <div className="mt-3 h-px relative overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
            <div
              className="absolute top-0 left-0 h-full transition-all duration-500"
              style={{ width: `${overallRate}%`, background: "linear-gradient(90deg, #00E5FF, rgba(0,229,255,0.2))" }}
            />
          </div>
        )}
      </div>

      {/* Tabs */}
      {(hasCustomer || hasHardware || hasRide) && (
        <>
          <div className="flex" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            {hasCustomer && (
              <TabButton
                label={`Customer${customerRate !== null ? ` · ${customerRate}%` : ""}`}
                active={tab === "customer"}
                onClick={() => setTab("customer")}
              />
            )}
            {hasHardware && (
              <TabButton label="Hardware" active={tab === "hardware"} onClick={() => setTab("hardware")} />
            )}
            {hasRide && (
              <TabButton
                label={`RIDE!${rideRate !== null ? ` · ${rideRate}%` : ""}`}
                active={tab === "ride"}
                onClick={() => setTab("ride")}
              />
            )}
          </div>

          <div className="px-6 py-2">
            {tab === "customer" && hasCustomer &&
              milestone.customerDocs.map((doc) => (
                <DocRow
                  key={doc.id}
                  doc={doc}
                  onChange={(id, status) => onDocChange(milestone.id, id, status, "customer")}
                />
              ))}

            {tab === "hardware" && hasHardware &&
              milestone.hardware!.map((hw, i) => (
                <div key={i} className="flex items-start justify-between gap-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex-1">
                    <p className="text-sm font-light leading-snug" style={{ color: "rgba(255,255,255,0.8)" }}>{hw.item}</p>
                    <p className="text-[10px] mt-0.5" style={{ fontFamily: "var(--font-mono), monospace", color: "rgba(255,255,255,0.25)" }}>
                      {hw.comment}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const idx = DOC_CYCLE.indexOf(hw.status);
                      onHardwareChange(milestone.id, i, DOC_CYCLE[(idx + 1) % DOC_CYCLE.length]);
                    }}
                    className="text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 transition-all shrink-0"
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      border: hw.status === "approved"
                        ? "1px solid rgba(0,229,255,0.4)"
                        : "1px solid rgba(255,255,255,0.1)",
                      color: hw.status === "approved"
                        ? "#00E5FF"
                        : hw.status === "submitted"
                        ? "rgba(255,255,255,0.6)"
                        : hw.status === "not_applicable"
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(255,255,255,0.35)",
                    }}
                  >
                    {HARDWARE_STATUS_LABELS[hw.status]}
                  </button>
                </div>
              ))}

            {tab === "ride" && hasRide &&
              milestone.rideDocs.map((doc) => (
                <DocRow
                  key={doc.id}
                  doc={doc}
                  onChange={(id, status) => onDocChange(milestone.id, id, status, "ride")}
                />
              ))}
          </div>
        </>
      )}

      {!hasCustomer && !hasHardware && !hasRide && (
        <div className="px-6 py-4">
          <p className="text-[9px] tracking-[0.25em] uppercase" style={{ fontFamily: "var(--font-mono), monospace", color: "rgba(255,255,255,0.2)" }}>
            No deliverables for this milestone
          </p>
        </div>
      )}
    </div>
  );
}
