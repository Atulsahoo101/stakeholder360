import { useState } from "react";
import { Stakeholder } from "../types/stakeholder";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { JSX } from "react/jsx-runtime";

interface OrgChartProps {
  stakeholders: Stakeholder[];
  onSelectStakeholder: (id: string) => void;
}

interface OrgNode {
  stakeholder: Stakeholder;
  children: OrgNode[];
}

export function OrgChart({ stakeholders, onSelectStakeholder }: OrgChartProps) {
  const [zoom, setZoom] = useState(100);

  // ---------------------------
  // 🔥 SAFE, CLEAN ACCOUNTS LIST
  // ---------------------------
  const accounts = Array.from(
    new Set(
      stakeholders
        .map((s) => s.accountName?.trim() || "__unknown__")
        .filter((v) => v !== "")
    )
  );

  const [selectedAccount, setSelectedAccount] = useState(accounts[0] ?? "__unknown__");

  const CURRENT_ACCOUNT = selectedAccount === "__unknown__" ? "" : selectedAccount;

  // ---------------------------
  // 🔥 BUILD ORG TREE SAFELY
  // ---------------------------
  const buildOrgTree = (): OrgNode[] => {
    const accountStakeholders = stakeholders.filter(
      (s) => (s.accountName || "") === CURRENT_ACCOUNT
    );

    const nodeMap = new Map<string, OrgNode>();

    // Create all nodes
    accountStakeholders.forEach((s) => {
      nodeMap.set(s.id, { stakeholder: s, children: [] });
    });

    const roots: OrgNode[] = [];

    // Link children to parents
    accountStakeholders.forEach((s) => {
      const node = nodeMap.get(s.id)!;

      if (s.reportsTo && nodeMap.has(s.reportsTo)) {
        nodeMap.get(s.reportsTo)!.children.push(node);
      } else {
        roots.push(node);
      }
    });

    return roots;
  };

  // ---------------------------
  // 🔥 COLORS
  // ---------------------------
  const getRelationshipColor = (relationship: string = "cold") => {
    switch (relationship) {
      case "hot":
        return "border-emerald-400 bg-emerald-50";
      case "warm":
        return "border-amber-400 bg-amber-50";
      case "cold":
      default:
        return "border-[#E4E4EA] bg-white";
    }
  };

  const getRelationshipBadgeColor = (relationship: string = "cold") => {
    switch (relationship) {
      case "hot":
        return "bg-emerald-500/20 text-emerald-700 border-emerald-300";
      case "warm":
        return "bg-amber-500/20 text-amber-700 border-amber-300";
      default:
        return "bg-slate-500/20 text-slate-700 border-slate-300";
    }
  };

  // ---------------------------
  // 🔥 RENDER NODE
  // ---------------------------
  const renderNode = (node: OrgNode): JSX.Element => {
    const s = node.stakeholder;
    const children = node.children;

    return (
      <div key={s.id} className="flex flex-col items-center">
        {/* CARD */}
        <div
          onClick={() => onSelectStakeholder(s.id)}
          className={`relative cursor-pointer transition-all hover:shadow-xl hover:scale-105
            w-64 p-4 rounded-xl border-2 ${getRelationshipColor(s.relationship)}
          `}
        >
          <div className="flex items-center gap-3 mb-2">
            <img
              src={s.photoUrl || "https://via.placeholder.com/80"}
              alt={s.name}
              className="w-12 h-12 rounded-full object-cover shadow-md"
            />
            <div className="flex-1 min-w-0">
              <p className="text-slate-900 font-medium truncate">{s.name}</p>
              <Badge className={`text-xs ${getRelationshipBadgeColor(s.relationship)}`}>
                {s.relationship || "cold"}
              </Badge>
            </div>
          </div>

          <p className="text-sm text-slate-700 line-clamp-2">{s.title}</p>
          <p className="text-xs text-slate-500">
            {s.department || s.businessUnit || "—"}
          </p>

          {s.lastContact && (
            <p className="text-xs text-slate-500 mt-2 border-t pt-2">
              Last contact:{" "}
              {new Date(s.lastContact).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </p>
          )}
        </div>

        {/* CHILDREN */}
        {children.length > 0 && (
          <div className="mt-8 relative">
            {/* vertical connector */}
            <div className="absolute left-1/2 top-0 w-0.5 h-8 bg-[#1C0047] -translate-x-1/2 -translate-y-8" />

            {/* horizontal connector if >1 child */}
            {children.length > 1 && (
              <div
                className="absolute top-0 h-0.5 bg-[#1C0047] -translate-y-8"
                style={{ left: "10%", right: "10%" }}
              />
            )}

            <div className={`flex gap-8 ${children.length === 1 ? "justify-center" : ""}`}>
              {children.map((child) => (
                <div key={child.stakeholder.id} className="relative">
                  <div className="absolute left-1/2 bottom-full w-0.5 h-8 bg-[#1C0047] -translate-x-1/2" />
                  {renderNode(child)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Build tree
  const orgTree = buildOrgTree();

  return (
    <div className="space-y-6">
      {/* CONTROLS */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          
          {/* ACCOUNT SELECT — fully safe */}
          <div className="flex items-center gap-4">
            <label className="text-sm text-[#1C0047]">Account:</label>

            <Select
              value={selectedAccount}
              onValueChange={(v: string) => setSelectedAccount(v)}
            >
              <SelectTrigger className="w-[220px] bg-white">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {accounts.map((acc) => (
                  <SelectItem
                    key={acc}
                    value={acc}
                  >
                    {acc === "__unknown__" ? "Unknown Account" : acc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* ZOOM CONTROL */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setZoom(Math.max(50, zoom - 10))}
            >
              <ZoomOut className="w-4 h-4" />
            </Button>

            <span className="text-sm text-[#857961] w-16 text-center">
              {zoom}%
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setZoom(Math.min(150, zoom + 10))}
            >
              <ZoomIn className="w-4 h-4" />
            </Button>

            <Button variant="outline" size="sm" onClick={() => setZoom(100)}>
              <Maximize2 className="w-4 h-4" />
            </Button>
          </div>

        </div>
      </Card>

      {/* ORG CHART */}
      <Card className="p-8 overflow-auto bg-white shadow-sm border border-[#E4E4EA]">
        <div
          className="inline-block"
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: "top center",
            transition: "transform 0.2s",
          }}
        >
          {orgTree.length === 0 ? (
            <div className="text-center py-12 text-[#857961]">
              No data for this account.
            </div>
          ) : (
            <div className="flex flex-col items-center gap-8 p-8">
              {orgTree.map((root) => renderNode(root))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
