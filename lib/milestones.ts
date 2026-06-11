export type DocStatus = "pending" | "submitted" | "approved" | "not_applicable";

export interface Document {
  id: string;
  name: string;
  status: DocStatus;
  ifApplicable?: boolean;
}

export interface Milestone {
  id: string;
  offset: string; // e.g. "L-10", "L-9"
  label: string;  // e.g. "KO", "Mission KO"
  customerDocs: Document[];
  rideDocs: Document[];
  hardware?: {
    item: string;
    comment: string;
    status: DocStatus;
  }[];
}

export const MILESTONES: Milestone[] = [
  {
    id: "l-12",
    offset: "L – 12",
    label: "Kick-Off",
    customerDocs: [],
    rideDocs: [
      { id: "r-l12-lsa", name: "Signed LSA", status: "pending" },
      { id: "r-l12-taa", name: "TAA questionnaire", status: "pending", ifApplicable: true },
      { id: "r-l12-export", name: "Export Licences / Compliance Agreement Template", status: "pending", ifApplicable: true },
    ],
  },
  {
    id: "l-10-9",
    offset: "L – 10 / L – 9",
    label: "KO",
    customerDocs: [
      { id: "c-ko-lsa", name: "Signed LSA", status: "pending" },
      { id: "c-ko-taa", name: "Completed TAA questionnaire", status: "pending", ifApplicable: true },
      { id: "c-ko-payload", name: "Payload configuration worksheet", status: "pending" },
    ],
    rideDocs: [
      { id: "r-l11-payload", name: "Satellite / Payload configuration worksheet", status: "pending" },
      { id: "r-l11-adapter", name: "Adapter characteristics", status: "pending", ifApplicable: true },
      { id: "r-l11-range", name: "Range Safety requirements", status: "pending" },
      { id: "r-l11-rs-doc", name: "Range safety submission document template", status: "pending" },
      { id: "r-l11-dyn", name: "Dynamic model worksheet", status: "pending" },
      { id: "r-l11-mass", name: "Mass properties worksheet", status: "pending" },
      { id: "r-l11-sep-sys", name: "Separation system worksheet", status: "pending", ifApplicable: true },
      { id: "r-l11-sep-ana", name: "Separation analysis template", status: "pending", ifApplicable: true },
      { id: "r-l11-tx", name: "Satellite transmitter verification worksheet", status: "pending" },
      { id: "r-l11-elec", name: "Electrical interface pinout worksheet", status: "pending", ifApplicable: true },
      { id: "r-l11-env", name: "Satellite environmental tests worksheet", status: "pending" },
      { id: "r-l11-envtmpl", name: "Satellite environmental verification report template", status: "pending" },
    ],
  },
  {
    id: "l-8-5",
    offset: "L – 8.5",
    label: "Mission KO",
    customerDocs: [
      { id: "c-mko-cad", name: "Payload CAD model", status: "pending" },
      { id: "c-mko-dyn", name: "Payload dynamic model and worksheet", status: "pending" },
      { id: "c-mko-mass", name: "Payload mass properties", status: "pending" },
      { id: "c-mko-elec", name: "Payload electrical interface pinout worksheet", status: "pending", ifApplicable: true },
      { id: "c-mko-envplan", name: "Payload environment test plan and schedule", status: "pending" },
      { id: "c-mko-prop", name: "Propulsion system description", status: "pending", ifApplicable: true },
    ],
    rideDocs: [],
  },
  {
    id: "l-6-5",
    offset: "L – 6.5",
    label: "Range Safety KO",
    customerDocs: [
      { id: "c-rsko-rs", name: "Range Safety checklist in line with AD3", status: "pending" },
    ],
    rideDocs: [],
  },
  {
    id: "l-5-5",
    offset: "L – 5.5",
    label: "Initial Integration",
    customerDocs: [
      { id: "c-55-integ", name: "Initial inputs to satellite integration", status: "pending" },
      { id: "c-55-transport", name: "Transportation Information", status: "pending", ifApplicable: true },
      { id: "c-55-export", name: "Export Licences / Compliance Agreement", status: "pending", ifApplicable: true },
    ],
    rideDocs: [
      { id: "r-55-checklist", name: "Launch Campaign planning checklist", status: "pending" },
      { id: "r-55-licensing", name: "Licensing information template", status: "pending" },
    ],
  },
  {
    id: "l-4-5",
    offset: "L – 4.5",
    label: "LC Meeting",
    customerDocs: [
      { id: "c-45-badge", name: "List of emails for launch site badging access", status: "pending", ifApplicable: true },
      { id: "c-45-gop", name: "Payload operations, verification & test plan at launch site (Ground Operation Plan)", status: "pending" },
      { id: "c-45-hazard", name: "Payload ground operation hazardous procedures", status: "pending", ifApplicable: true },
      { id: "c-45-massfinal", name: "Payload mass property (final issue)", status: "pending" },
      { id: "c-45-rs-tail", name: "Range Safety Users' Requirements Manual (AD3) tailoring", status: "pending", ifApplicable: true },
      { id: "c-45-ins", name: "Completed insurance information inputs, including TPL-related 3rd party declaration", status: "pending", ifApplicable: true },
      { id: "c-45-mssp", name: "Missile System prelaunch safety package", status: "pending", ifApplicable: true },
    ],
    rideDocs: [],
  },
  {
    id: "l-4",
    offset: "L – 4",
    label: "TRR / TR / PSR",
    customerDocs: [
      { id: "c-4-envplan", name: "Satellite environment test plan (final)", status: "pending" },
      { id: "c-4-deployer", name: "Deployer environment test report", status: "pending" },
      { id: "c-4-afsc", name: "AFSCPMAN 91-710 standard or tailoring compliance letter", status: "pending" },
    ],
    rideDocs: [],
  },
  {
    id: "l-3-5",
    offset: "L – 3.5",
    label: "LRR / Preliminary Mission Analysis",
    customerDocs: [
      { id: "c-35-envreport", name: "Satellite environment test report", status: "pending" },
      { id: "c-35-intproc", name: "Satellite Integration procedure", status: "pending" },
      { id: "c-35-vtproc", name: "Satellite Verification & Tests procedures", status: "pending" },
      { id: "c-35-lcc", name: "Final inputs to launch campaign checklist", status: "pending" },
      { id: "c-35-lcs", name: "Final inputs to launch campaign schedule", status: "pending" },
      { id: "c-35-lic", name: "Completed licensing information inputs", status: "pending" },
      { id: "c-35-liccert", name: "Satellite Licensing certification letter", status: "pending" },
      { id: "c-35-liccopy", name: "Copies of Satellite licenses", status: "pending" },
    ],
    rideDocs: [
      { id: "r-35-inject", name: "Predicted injection report", status: "pending" },
      { id: "r-35-icd", name: "ICD", status: "pending" },
    ],
  },
  {
    id: "l-2-5",
    offset: "L – 2.5",
    label: "Mission Analysis",
    customerDocs: [],
    rideDocs: [
      { id: "r-25-traj", name: "Trajectory analysis results", status: "pending" },
      { id: "r-25-sep", name: "Satellite separation analysis", status: "pending", ifApplicable: true },
      { id: "r-25-icd", name: "Final ICD for signature", status: "pending" },
    ],
  },
  {
    id: "l-1-5",
    offset: "L – 1.5",
    label: "PSR / Launch Campaign",
    customerDocs: [],
    hardware: [
      { item: "Satellite fully tested", comment: "Delivered at launch site, USA", status: "pending" },
      { item: "Ground Support Equipment", comment: "To cover assembly verification/tests post delivery. Delivered at launch site, USA", status: "pending" },
    ],
    rideDocs: [
      { id: "r-15-report", name: "Report on tests and verification before integration onto the launcher", status: "pending" },
    ],
  },
  {
    id: "l-0",
    offset: "L",
    label: "Launch",
    customerDocs: [],
    rideDocs: [
      { id: "r-l0-orbit", name: "Orbit injection parameters", status: "pending" },
    ],
  },
];
