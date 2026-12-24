import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, CheckCircle2, XCircle, AlertCircle, ClipboardList, Eye } from "lucide-react";

const testRecords = [
  { 
    id: "TEST-001", 
    feature: "Developer Payables Tab", 
    description: "Verify new tab renders and displays mock data correctly.", 
    status: "passed" as const, 
    evidence: "Screenshot attached: dev-payables-view.png", 
    tester: "Trish", 
    date: "Dec 24, 2026" 
  },
  { 
    id: "TEST-002", 
    feature: "MOU Archive Linking", 
    description: "Ensure MOU ID correctly links to Invoice DEV-INV-001.", 
    status: "passed" as const, 
    evidence: "Video recording: mou-link-flow.mp4", 
    tester: "Trish", 
    date: "Dec 24, 2026" 
  },
  { 
    id: "TEST-003", 
    feature: "Owner Approval Queue", 
    description: "Test rejection flow for unauthorized users.", 
    status: "failed" as const, 
    evidence: "Error: 403 Forbidden on submit. Needs review.", 
    tester: "Trish", 
    date: "Dec 24, 2026" 
  },
  { 
    id: "TEST-004", 
    feature: "Payment Evidence Upload", 
    description: "Upload proof of payment for CloudServe Ltd.", 
    status: "pending" as const, 
    evidence: "—", 
    tester: "—", 
    date: "—" 
  },
];

export default function Acceptance() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredTests = useMemo(() => {
    return testRecords.filter(record => {
      if (statusFilter !== "all" && record.status !== statusFilter) return false;
      
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!record.id.toLowerCase().includes(query) && 
            !record.feature.toLowerCase().includes(query)) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Acceptance Testing</h1>
          <p className="text-muted-foreground mt-1">Independent QA validation and evidence logging.</p>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <ClipboardList className="mr-2 h-4 w-4" /> Record New Test
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Total Test Cases</p>
          <p className="text-3xl font-bold text-foreground mt-1">12</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Passed</p>
          <p className="text-3xl font-bold text-success mt-1">8</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Failed / Blocked</p>
          <p className="text-3xl font-bold text-destructive mt-1">2</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Pending Review</p>
          <p className="text-3xl font-bold text-warning mt-1">2</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Input
            placeholder="Search by Test ID or Feature..."
            className="bg-secondary border-border pr-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px] bg-secondary border-border">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="passed">Passed</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Test Results Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Test ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Feature</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Description</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Evidence</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Tester</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredTests.map((record, i) => (
              <tr key={i} className="hover:bg-secondary/30">
                <td className="px-4 py-3 text-foreground font-medium">{record.id}</td>
                <td className="px-4 py-3 text-foreground font-medium">{record.feature}</td>
                <td className="px-4 py-3 text-muted-foreground text-sm max-w-xs truncate">{record.description}</td>
                <td className="px-4 py-3 text-muted-foreground text-sm max-w-[150px] truncate">{record.evidence}</td>
                <td className="px-4 py-3 text-foreground">{record.tester}</td>
                <td className="px-4 py-3 text-muted-foreground">{record.date}</td>
                <td className="px-4 py-3">
                  <StatusBadge 
                    status={record.status === "passed" ? "success" : record.status === "failed" ? "error" : "warning"}
                    label={record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  />
                </td>
                <td className="px-4 py-3">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                    <Eye className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredTests.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            No test records found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
