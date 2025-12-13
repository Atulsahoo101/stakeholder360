import React, { useState } from "react";
import { Stakeholder } from "../types/stakeholder";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./ui/select";
import { Card } from "./ui/card";
import { Search, ArrowUpDown, Eye, Mail, Phone } from "lucide-react";

interface StakeholderTableProps {
  stakeholders: Stakeholder[];
  onSelectStakeholder: (id: string) => void;
}

export function StakeholderTable({
  stakeholders,
  onSelectStakeholder
}: StakeholderTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAccount, setFilterAccount] = useState("all");
  const [filterRelationship, setFilterRelationship] = useState("all");
  const [sortField, setSortField] = useState<keyof Stakeholder>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // ⭐ CLEAN accounts list (no empty values)
  const accounts = Array.from(
    new Set(
      stakeholders
        .map((s) => s.accountName?.trim())
        .filter((v) => v && v !== "")
    )
  );

  const filteredStakeholders = stakeholders
    .filter((s) => {
      const name = s.name?.toLowerCase() ?? "";
      const title = s.title?.toLowerCase() ?? "";
      const company = s.company?.toLowerCase() ?? "";
      const location = s.location?.toLowerCase() ?? "";

      const matchesSearch =
        name.includes(searchTerm.toLowerCase()) ||
        title.includes(searchTerm.toLowerCase()) ||
        company.includes(searchTerm.toLowerCase()) ||
        location.includes(searchTerm.toLowerCase());

      const matchesAccount =
        filterAccount === "all" ||
        s.accountName === filterAccount ||
        (filterAccount === "__missing__" && !s.accountName);

      const matchesRelationship =
        filterRelationship === "all" ||
        s.relationship === filterRelationship;

      return matchesSearch && matchesAccount && matchesRelationship;
    })
    .sort((a, b) => {
      const aVal = (a[sortField] as any) ?? "";
      const bVal = (b[sortField] as any) ?? "";

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDirection === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return 0;
    });

  const handleSort = (field: keyof Stakeholder) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getRelationshipColor = (
    relationship: string | null | undefined
  ) => {
    const rel = relationship ?? "cold";
    switch (rel) {
      case "hot":
        return "bg-emerald-500/20 text-emerald-700 border-emerald-300";
      case "warm":
        return "bg-amber-500/20 text-amber-700 border-amber-300";
      default:
        return "bg-slate-500/20 text-slate-700 border-slate-300";
    }
  };

  return (
    <div className="space-y-6">
      
      {/* FILTER BAR */}
      <Card className="p-6 shadow-sm border border-[#E4E4EA]">
        <div className="grid grid-cols-4 gap-4">
          
          {/* Search */}
          <div className="col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search stakeholders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Account Filter (SAFE) */}
          <Select
            value={filterAccount}
            onValueChange={(val: string) => setFilterAccount(val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Accounts" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>

              {accounts.map((account) => (
                <SelectItem
                  key={account}
                  value={account || "__missing__"}
                >
                  {account || "Unknown"}
                </SelectItem>
              ))}

              {/* If DB contains empty/NULL account */}
              <SelectItem value="__missing__">Unknown</SelectItem>
            </SelectContent>
          </Select>

          {/* Relationship Filter */}
          <Select
            value={filterRelationship}
            onValueChange={(val: string) => setFilterRelationship(val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Relationships" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Relationships</SelectItem>
              <SelectItem value="hot">Hot</SelectItem>
              <SelectItem value="warm">Warm</SelectItem>
              <SelectItem value="cold">Cold</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-4 text-sm text-[#857961]">
          Showing {filteredStakeholders.length} of {stakeholders.length} stakeholders
        </div>
      </Card>

      
      {/* TABLE */}
      <Card className="shadow-sm border border-[#E4E4EA]">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#EBE3D6]">
                <TableHead className="w-[250px]">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("name")}
                  >
                    Name <ArrowUpDown className="w-3 h-3" />
                  </Button>
                </TableHead>

                <TableHead>Title</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Business Unit</TableHead>
                <TableHead>Relationship</TableHead>
                <TableHead>Last Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredStakeholders.map((s) => (
                <TableRow
                  key={s.id}
                  className="hover:bg-[#B3EEF1]/20 cursor-pointer"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={s.photoUrl || "https://via.placeholder.com/50"}
                        alt={s.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-[#1C0047]">{s.name}</p>
                        <p className="text-sm text-[#857961]">
                          {s.email || "—"}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>{s.title || "—"}</TableCell>
                  <TableCell>{s.company || "—"}</TableCell>
                  <TableCell>{s.location || "—"}</TableCell>

                  <TableCell>
                    <Badge className="bg-[#C9DEF4] text-[#1C0047]">
                      {s.businessUnit || "—"}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <Badge className={getRelationshipColor(s.relationship)}>
                      {s.relationship || "—"}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {s.lastContact
                      ? new Date(s.lastContact).toLocaleDateString()
                      : "Never"}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSelectStakeholder(s.id)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </div>
      </Card>
    </div>
  );
}
