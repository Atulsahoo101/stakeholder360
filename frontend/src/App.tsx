import { useState, useMemo, useEffect } from "react";
import { Stakeholder, OutreachActivity, CaseStudy } from "./types/stakeholder";
import api from "./api/client";

import { StakeholderDetail } from "./components/StakeholderDetail";
import { StakeholderTable } from "./components/StakeholderTable";
import { OrgChart } from "./components/OrgChart";

import { Button } from "./components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "./components/ui/select";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "./components/ui/sheet";

import { Users, LayoutGrid, GitBranch, User, Menu } from "lucide-react";

type ViewMode = "detail" | "table" | "chart";

/* ============================================================
   ⬇️ Mapping functions — SAFEST possible DB → Frontend mapping
   ============================================================ */
const mapStakeholder = (s: any): Stakeholder => ({
  id: String(s.id ?? s.stakeholder_id ?? ""),

  name: s.name ?? s.client_name ?? "Unknown",
  title: s.title ?? "",
  company: s.company ?? "",
  email: s.email ?? "",
  phone: s.phone ?? "",
  location: s.location ?? "",
  linkedinUrl: s.linkedin_url ?? "",
  photoUrl: s.photo_url ?? "",

  designation: s.designation ?? "",
  designationSeniority: s.designation_seniority ?? "",
  department: s.department ?? "",
  bio: s.bio ?? "",

  lastContact: s.last_contact ? new Date(s.last_contact) : undefined,
  nextFollowUp: s.next_follow_up ? new Date(s.next_follow_up) : undefined,

  reportsTo: s.reports_to ?? "",
  reportingManagerTitle: s.reporting_manager_title ?? "",
  directReports: Array.isArray(s.direct_reports) ? s.direct_reports : [],

  accountName: s.account_name ?? "",
  clientName: s.client_name ?? s.name ?? "",

  subsidiaryVertical: s.subsidiary_vertical ?? "",
  workingGroup: s.working_group ?? "",
  businessUnit: s.business_unit ?? "",
  businessGroup: s.business_group ?? "",
  businessSegment: s.business_segment ?? "",
  businessFunctions: s.business_functions ?? "",
  serviceLine: s.service_line ?? "",

  projects: Array.isArray(s.projects) ? s.projects : [],
  interests: Array.isArray(s.interests) ? s.interests : [],
  tags: Array.isArray(s.tags) ? s.tags : [],

  mathcoLinkedInConnects: Array.isArray(s.mathco_linkedin_connects)
    ? s.mathco_linkedin_connects
    : [],
  mutualConnections: Array.isArray(s.mutual_connections)
    ? s.mutual_connections
    : [],

  introductionPath: s.introduction_path ?? "",
  pursuedInPast: s.pursued_in_past ?? false,
  backgroundContext: s.background_context ?? "",
  whoWillReachOut: s.who_will_reach_out ?? "",

  leverForReachout: Array.isArray(s.lever_for_reachout)
    ? s.lever_for_reachout
    : [],

  leadPriority: s.lead_priority ?? "",
  leadStatus: s.lead_status ?? "",
  relationship: s.relationship ?? "neutral",

  contractorCompanies: Array.isArray(s.contractor_companies)
    ? s.contractor_companies
    : [],
});

const mapOutreach = (o: any): OutreachActivity => ({
  id: String(o.id ?? Date.now()),
  stakeholderId: o.stakeholder_id ?? o.stakeholder ?? "",
  activityType: o.activity_type ?? "",
  subject: o.subject ?? "",
  notes: o.notes ?? "",
  outcome: o.outcome ?? "",
  performedBy: o.performed_by ?? "",
  date: new Date(o.date ?? o.created_at ?? Date.now()),
  type: o.type ?? "",
});

const mapCaseStudy = (c: any): CaseStudy => ({
  id: String(c.id ?? Date.now()),
  stakeholderId: c.stakeholder_id ?? "",
  title: c.title ?? "",
  description: c.description ?? "",
  industry: c.industry ?? "",
  summary: c.summary ?? c.description ?? "",
  outcomes: Array.isArray(c.outcomes) ? c.outcomes : [],
});

/* ============================================================+asss
   MAIN APP
   ============================================================ */

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("detail");

  const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
  const [outreachActivities, setOutreachActivities] = useState<OutreachActivity[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);

  const [selectedStakeholderId, setSelectedStakeholderId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* ============================================================
     LOAD DATA
     ============================================================ */
  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        const [sRes, oRes, cRes] = await Promise.all([
          api.get("/stakeholders"),
          api.get("/outreach"),
          api.get("/case-studies"),
        ]);

        if (!active) return;

        const sData = (sRes.data ?? []).map(mapStakeholder);
        const oData = (oRes.data ?? []).map(mapOutreach);
        const cData = (cRes.data ?? []).map(mapCaseStudy);

        setStakeholders(sData);
        setOutreachActivities(oData);
        setCaseStudies(cData);

        if (!selectedStakeholderId && sData.length > 0) {
          setSelectedStakeholderId(sData[0].id);
        }
      } catch (err: any) {
        setError(err?.message ?? "Failed to fetch data");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  /* ============================================================
     FILTER OPTIONS (No empty values)
     ============================================================ */
  const accounts = useMemo(
    () =>
      [...new Set(stakeholders.map((s) => s.accountName).filter((v) => v && v.trim()))],
    [stakeholders]
  );

  const verticals = useMemo(
    () =>
      [...new Set(stakeholders.map((s) => s.subsidiaryVertical).filter((v) => v && v.trim()))],
    [stakeholders]
  );

  const workingGroups = useMemo(
    () =>
      [...new Set(stakeholders.map((s) => s.workingGroup).filter((v) => v && v.trim()))],
    [stakeholders]
  );

  const businessUnits = useMemo(
    () =>
      [...new Set(stakeholders.map((s) => s.businessUnit).filter((v) => v && v.trim()))],
    [stakeholders]
  );

  const serviceLines = useMemo(
    () =>
      [...new Set(stakeholders.map((s) => s.serviceLine).filter((v) => v && v.trim()))],
    [stakeholders]
  );

  const clientNames = useMemo(
    () =>
      stakeholders
        .map((s) => ({ id: s.id, name: s.name }))
        .filter((x) => x.id && x.name),
    [stakeholders]
  );

  /* ============================================================
     FILTER STATES
     ============================================================ */
  const [filterAccount, setFilterAccount] = useState("all");
  const [filterVertical, setFilterVertical] = useState("all");
  const [filterWorkingGroup, setFilterWorkingGroup] = useState("all");
  const [filterBusinessUnit, setFilterBusinessUnit] = useState("all");
  const [filterServiceLine, setFilterServiceLine] = useState("all");
  const [filterClientName, setFilterClientName] = useState("all");

  /* ============================================================
     APPLY FILTERS
     ============================================================ */
  const filteredStakeholders = stakeholders.filter((s) => {
    if (filterAccount !== "all" && s.accountName !== filterAccount) return false;
    if (filterVertical !== "all" && s.subsidiaryVertical !== filterVertical) return false;
    if (filterWorkingGroup !== "all" && s.workingGroup !== filterWorkingGroup)
      return false;
    if (filterBusinessUnit !== "all" && s.businessUnit !== filterBusinessUnit)
      return false;
    if (filterServiceLine !== "all" && s.serviceLine !== filterServiceLine)
      return false;
    if (filterClientName !== "all" && s.id !== filterClientName) return false;

    return true;
  });

  /* ============================================================
     SELECTED STAKEHOLDER
     ============================================================ */
  const selectedStakeholder =
    stakeholders.find((s) => s.id === selectedStakeholderId) ?? null;

  const stakeholderActivities = outreachActivities.filter(
    (x) => x.stakeholderId === selectedStakeholderId
  );

  /* ============================================================
     LOADING & ERROR UI
     ============================================================ */
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading…</div>;
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        {error}
      </div>
    );
  }

  /* ============================================================
     MAIN UI — OPTION A (Your Original Layout)
     ============================================================ */
  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {/* ===========================
          HAMBURGER NAVIGATION
         =========================== */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="fixed top-4 left-4 z-[100] w-12 h-12 rounded-lg bg-white border-2 border-[#E4E4EA] shadow-lg hover:bg-[#FFA497] hover:border-[#FFA497] hover:text-white transition-all"
          >
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>

        <SheetContent side="left" className="w-72 p-0 bg-white">
          <SheetHeader className="p-6 border-b bg-[#1C0047]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FFA497] flex items-center justify-center">
                <Users className="w-6 h-6 text-[#1C0047]" />
              </div>
              <SheetTitle className="text-white">Navigation</SheetTitle>
            </div>
          </SheetHeader>

          <div className="flex flex-col gap-2 p-4">
            <button
              onClick={() => {
                setViewMode("detail");
                setMenuOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                viewMode === "detail"
                  ? "bg-[#1C0047] text-white shadow-md"
                  : "hover:bg-[#EBE3D6] text-[#1C0047]"
              }`}
            >
              <User className="w-5 h-5" />
              <span>Stakeholder Detail</span>
            </button>

            <button
              onClick={() => {
                setViewMode("table");
                setMenuOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                viewMode === "table"
                  ? "bg-[#1C0047] text-white shadow-md"
                  : "hover:bg-[#EBE3D6] text-[#1C0047]"
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
              <span>Table View</span>
            </button>

            <button
              onClick={() => {
                setViewMode("chart");
                setMenuOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                viewMode === "chart"
                  ? "bg-[#1C0047] text-white shadow-md"
                  : "hover:bg-[#EBE3D6] text-[#1C0047]"
              }`}
            >
              <GitBranch className="w-5 h-5" />
              <span>Org Chart</span>
            </button>
          </div>
        </SheetContent>
      </Sheet>

      {/* ===========================
          HEADER + FILTERS
         =========================== */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm border-[#E4E4EA]">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 ml-14">
              <div className="w-10 h-10 rounded-xl bg-[#1C0047] flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl text-[#1C0047]">Stakeholder360</h1>
                <p className="text-sm text-[#857961]">
                  Personalized Outreach Platform
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="px-4 py-2 bg-[#EBE3D6] rounded-lg border border-[#E4E4EA]">
                <p className="text-sm text-[#857961]">
                  Welcome back, <span className="text-[#1C0047]">Mansit</span>
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FFA497] flex items-center justify-center text-white shadow-lg">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* ===========================
              FILTERS
             =========================== */}
          <div className="mt-6 p-4 bg-[#C9DEF4] rounded-xl shadow-sm">
            <div className="grid grid-cols-6 gap-3">
              {/* Account */}
              <FilterSelect
                label="Account"
                value={filterAccount}
                onValueChange={setFilterAccount}
                options={accounts}
              />

              {/* Vertical */}
              <FilterSelect
                label="Subsidiary / Vertical"
                value={filterVertical}
                onValueChange={setFilterVertical}
                options={verticals}
              />

              {/* Working Group */}
              <FilterSelect
                label="Working Group"
                value={filterWorkingGroup}
                onValueChange={setFilterWorkingGroup}
                options={workingGroups}
              />

              {/* Business Unit */}
              <FilterSelect
                label="Business Unit"
                value={filterBusinessUnit}
                onValueChange={setFilterBusinessUnit}
                options={businessUnits}
              />

              {/* Service Line */}
              <FilterSelect
                label="Service Line"
                value={filterServiceLine}
                onValueChange={setFilterServiceLine}
                options={serviceLines}
              />

              {/* Client Name */}
              <FilterSelect
                label="Client Name"
                value={filterClientName}
                onValueChange={(v) => {
                  setFilterClientName(v);
                  if (v !== "all") setSelectedStakeholderId(v);
                }}
                options={clientNames.map((x) => ({ value: x.id, label: x.name }))}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
              <span>
                Showing {filteredStakeholders.length} of {stakeholders.length} stakeholders
              </span>

              {(filterAccount !== "all" ||
                filterVertical !== "all" ||
                filterWorkingGroup !== "all" ||
                filterBusinessUnit !== "all" ||
                filterServiceLine !== "all" ||
                filterClientName !== "all") && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setFilterAccount("all");
                    setFilterVertical("all");
                    setFilterWorkingGroup("all");
                    setFilterBusinessUnit("all");
                    setFilterServiceLine("all");
                    setFilterClientName("all");
                  }}
                  className="h-7 text-xs"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ===========================
          MAIN CONTENT
         =========================== */}
      <main className="container mx-auto px-6 py-8">
        {viewMode === "detail" && selectedStakeholder && (
          <StakeholderDetail
            stakeholder={selectedStakeholder}
            activities={stakeholderActivities}
            caseStudies={caseStudies}
            onUpdate={() => {}}
            onAddActivity={() => {}}
          />
        )}

        {viewMode === "table" && (
          <StakeholderTable
            stakeholders={filteredStakeholders}
            onSelectStakeholder={(id) => {
              setSelectedStakeholderId(id);
              setViewMode("detail");
            }}
          />
        )}

        {viewMode === "chart" && (
          <OrgChart
            stakeholders={filteredStakeholders}
            onSelectStakeholder={(id) => {
              setSelectedStakeholderId(id);
              setViewMode("detail");
            }}
          />
        )}
      </main>

      {/* ===========================
          FOOTER
         =========================== */}
      <footer className="border-t bg-white/80 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <p>© 2025 Stakeholder360. All rights reserved.</p>

            <div className="flex items-center gap-4">
              <span>{filteredStakeholders.length} stakeholders</span>
              <span className="w-1 h-1 rounded-full bg-slate-400" />
              <span>{outreachActivities.length} outreach logs</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================
   SMALL SHARED FILTER SELECT COMPONENT
   ============================================================ */
function FilterSelect({
  label,
  value,
  onValueChange,
  options,
}: {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  options: (string | { value: string; label: string })[];
}) {
  return (
    <div>
      <label className="text-xs text-slate-700 mb-1.5 block">{label}</label>

      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="bg-white h-9">
          <SelectValue placeholder="All" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All</SelectItem>

          {options
            .filter((o) => {
              if (typeof o === "string") return o.trim() !== "";
              if (typeof o === "object") return o.value.trim() !== "";
              return false;
            })
            .map((o, i) => {
              if (typeof o === "string") {
                return (
                  <SelectItem key={i} value={o}>
                    {o}
                  </SelectItem>
                );
              }
              return (
                <SelectItem key={i} value={o.value}>
                  {o.label}
                </SelectItem>
              );
            })}
        </SelectContent>
      </Select>
    </div>
  );
}
