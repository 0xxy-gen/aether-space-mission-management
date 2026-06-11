"use client";

import { Milestone, Document, DocStatus } from "@/lib/milestones";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DocRow } from "@/components/DocRow";

interface Props {
  milestone: Milestone;
  onDocChange: (milestoneId: string, docId: string, status: DocStatus, party: "customer" | "ride") => void;
  onHardwareChange: (milestoneId: string, itemIndex: number, status: DocStatus) => void;
}

function completionRate(docs: Document[]) {
  if (!docs.length) return null;
  const done = docs.filter((d) => d.status === "approved" || d.status === "not_applicable").length;
  return Math.round((done / docs.length) * 100);
}

export function MilestoneCard({ milestone, onDocChange, onHardwareChange }: Props) {
  const allDocs = [...milestone.customerDocs, ...milestone.rideDocs];
  const overallRate = completionRate(allDocs);
  const customerRate = completionRate(milestone.customerDocs);
  const rideRate = completionRate(milestone.rideDocs);

  const hasHardware = milestone.hardware && milestone.hardware.length > 0;
  const hasCustomer = milestone.customerDocs.length > 0;
  const hasRide = milestone.rideDocs.length > 0;

  const isComplete = overallRate === 100;

  return (
    <Card className="bg-zinc-900/60 border-zinc-800 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-mono text-blue-400 tracking-widest uppercase">{milestone.offset}</span>
            <h3 className="text-base font-semibold text-zinc-100 mt-0.5">{milestone.label}</h3>
          </div>
          {isComplete ? (
            <Badge className="bg-emerald-950 text-emerald-300 border-emerald-800 border text-xs">Complete</Badge>
          ) : overallRate !== null ? (
            <span className="text-xs text-zinc-500 font-mono">{overallRate}%</span>
          ) : null}
        </div>
        {overallRate !== null && (
          <Progress
            value={overallRate}
            className="h-1 mt-2 bg-zinc-800 [&>div]:bg-blue-500"
          />
        )}
      </CardHeader>

      <CardContent className="pt-0">
        {!hasCustomer && !hasRide && !hasHardware ? (
          <p className="text-xs text-zinc-600 italic">No deliverables for this milestone.</p>
        ) : (
          <Tabs defaultValue={hasCustomer ? "customer" : hasHardware ? "hardware" : "ride"}>
            <TabsList className="bg-zinc-800/60 mb-3 h-8">
              {hasCustomer && (
                <TabsTrigger value="customer" className="text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100 text-zinc-400">
                  Customer {customerRate !== null ? `· ${customerRate}%` : ""}
                </TabsTrigger>
              )}
              {hasHardware && (
                <TabsTrigger value="hardware" className="text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100 text-zinc-400">
                  Hardware
                </TabsTrigger>
              )}
              {hasRide && (
                <TabsTrigger value="ride" className="text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100 text-zinc-400">
                  RIDE! {rideRate !== null ? `· ${rideRate}%` : ""}
                </TabsTrigger>
              )}
            </TabsList>

            {hasCustomer && (
              <TabsContent value="customer" className="mt-0">
                {milestone.customerDocs.map((doc) => (
                  <DocRow
                    key={doc.id}
                    doc={doc}
                    onChange={(id, status) => onDocChange(milestone.id, id, status, "customer")}
                  />
                ))}
              </TabsContent>
            )}

            {hasHardware && (
              <TabsContent value="hardware" className="mt-0">
                {milestone.hardware!.map((hw, i) => (
                  <div key={i} className="flex items-start justify-between gap-3 py-2.5 border-b border-zinc-800/60 last:border-0">
                    <div className="flex-1">
                      <p className="text-sm text-zinc-300 leading-snug">{hw.item}</p>
                      <p className="text-xs text-zinc-600 mt-0.5">{hw.comment}</p>
                    </div>
                    <button
                      onClick={() => {
                        const cycle: DocStatus[] = ["pending", "submitted", "approved", "not_applicable"];
                        const idx = cycle.indexOf(hw.status);
                        onHardwareChange(milestone.id, i, cycle[(idx + 1) % cycle.length]);
                      }}
                    >
                      <Badge
                        variant="outline"
                        className={`text-xs px-2 py-0.5 cursor-pointer transition-colors ${
                          hw.status === "pending"
                            ? "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
                            : hw.status === "submitted"
                            ? "bg-blue-950 text-blue-300 border-blue-800 hover:bg-blue-900"
                            : hw.status === "approved"
                            ? "bg-emerald-950 text-emerald-300 border-emerald-800 hover:bg-emerald-900"
                            : "bg-zinc-900 text-zinc-600 border-zinc-800 hover:bg-zinc-800"
                        }`}
                      >
                        {hw.status === "pending" ? "Pending" : hw.status === "submitted" ? "Submitted" : hw.status === "approved" ? "Delivered" : "N/A"}
                      </Badge>
                    </button>
                  </div>
                ))}
              </TabsContent>
            )}

            {hasRide && (
              <TabsContent value="ride" className="mt-0">
                {milestone.rideDocs.map((doc) => (
                  <DocRow
                    key={doc.id}
                    doc={doc}
                    onChange={(id, status) => onDocChange(milestone.id, id, status, "ride")}
                  />
                ))}
              </TabsContent>
            )}
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}
