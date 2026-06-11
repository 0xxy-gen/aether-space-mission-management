"use client";

import { Document, DocStatus } from "@/lib/milestones";
import { Badge } from "@/components/ui/badge";

const STATUS_CONFIG: Record<DocStatus, { label: string; class: string }> = {
  pending:        { label: "Pending",        class: "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700" },
  submitted:      { label: "Submitted",      class: "bg-blue-950 text-blue-300 border-blue-800 hover:bg-blue-900" },
  approved:       { label: "Approved",       class: "bg-emerald-950 text-emerald-300 border-emerald-800 hover:bg-emerald-900" },
  not_applicable: { label: "N/A",            class: "bg-zinc-900 text-zinc-600 border-zinc-800 hover:bg-zinc-800" },
};

const CYCLE: DocStatus[] = ["pending", "submitted", "approved", "not_applicable"];

interface Props {
  doc: Document;
  onChange: (id: string, status: DocStatus) => void;
}

export function DocRow({ doc, onChange }: Props) {
  const cfg = STATUS_CONFIG[doc.status];

  function cycleStatus() {
    const idx = CYCLE.indexOf(doc.status);
    onChange(doc.id, CYCLE[(idx + 1) % CYCLE.length]);
  }

  return (
    <div className="flex items-start justify-between gap-3 py-2.5 border-b border-zinc-800/60 last:border-0 group">
      <span className="text-sm text-zinc-300 leading-snug flex-1">
        {doc.name}
        {doc.ifApplicable && (
          <span className="ml-1.5 text-xs text-zinc-600">(if applicable)</span>
        )}
      </span>
      <button
        onClick={cycleStatus}
        title="Click to advance status"
        className="shrink-0 mt-0.5"
      >
        <Badge
          variant="outline"
          className={`text-xs px-2 py-0.5 cursor-pointer transition-colors ${cfg.class}`}
        >
          {cfg.label}
        </Badge>
      </button>
    </div>
  );
}
