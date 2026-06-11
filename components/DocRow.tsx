"use client";

import { Document, DocStatus } from "@/lib/milestones";

const CYCLE: DocStatus[] = ["pending", "submitted", "approved", "not_applicable"];

const STATUS_STYLE: Record<DocStatus, { label: string; color: string; border: string }> = {
  pending:        { label: "Pending",   color: "rgba(255,255,255,0.35)", border: "rgba(255,255,255,0.1)"   },
  submitted:      { label: "Submitted", color: "rgba(255,255,255,0.65)", border: "rgba(255,255,255,0.2)"   },
  approved:       { label: "Approved",  color: "#00E5FF",                border: "rgba(0,229,255,0.4)"     },
  not_applicable: { label: "N/A",       color: "rgba(255,255,255,0.2)",  border: "rgba(255,255,255,0.06)"  },
};

interface Props {
  doc: Document;
  onChange: (id: string, status: DocStatus) => void;
}

export function DocRow({ doc, onChange }: Props) {
  const s = STATUS_STYLE[doc.status];

  function cycle() {
    const idx = CYCLE.indexOf(doc.status);
    onChange(doc.id, CYCLE[(idx + 1) % CYCLE.length]);
  }

  return (
    <div
      className="flex items-start justify-between gap-4 py-3"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      <span className="text-sm font-light leading-snug flex-1" style={{ color: "rgba(255,255,255,0.75)" }}>
        {doc.name}
        {doc.ifApplicable && (
          <span className="ml-1.5 text-[9px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-mono), monospace", color: "rgba(255,255,255,0.2)" }}>
            if applicable
          </span>
        )}
      </span>
      <button
        onClick={cycle}
        title="Click to advance status"
        className="text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 transition-all shrink-0"
        style={{
          fontFamily: "var(--font-mono), monospace",
          color: s.color,
          border: `1px solid ${s.border}`,
          boxShadow: doc.status === "approved" ? "0 0 8px rgba(0,229,255,0.15)" : "none",
        }}
      >
        {s.label}
      </button>
    </div>
  );
}
