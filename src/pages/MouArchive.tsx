import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Search, Download, ExternalLink, FileSignature } from "lucide-react";

const mouRecords = [
  { 
    id: "MOU-2024-001", 
    title: "Frontend Development Agreement", 
    linkedInvoice: "DEV-INV-001", 
    deliverableId: "DEL-8821", 
    signatories: "Josh, Admin", 
    status: "signed" as const, 
    date: "Apr 15, 2024" 
  },
  { 
    id: "MOU-2024-002", 
    title: "Cloud Infrastructure SLA", 
    linkedInvoice: "DEV-INV-002", 
    deliverableId: "DEL-8822", 
    signatories: "CloudServe Ltd, Admin", 
    status: "signed" as const, 
    date: "Apr 10, 2024" 
  },
  { 
    id: "MOU-2024-003", 
    title: "UI/UX Design Contract", 
    linkedInvoice: "DEV-INV-003", 
    deliverableId: "DEL-8823", 
    signatories: "Sarah, Admin", 
    status: "pending" as const, 
    date: "Apr 22, 2024" 
  },
  { 
    id: "MOU-2024-004", 
    title: "Backend API Integration", 
    linkedInvoice: "DEV-INV-004", 
    deliverableId: "DEL-8824", 
    signatories: "Backend Team, Admin", 
    status: "expired" as const, 
    date: "Mar 01, 2024" 
  },
];

export default function MouArchive() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredRecords = useMemo(() => {
    return mouRecords.filter(record => {
      if (statusFilter !== "all" && record.status !== statusFilter) return false;
      
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!record.id.toLowerCase().includes(query) && 
            !record.title.toLowerCase().includes(query) &&
            !record.linkedInvoice.toLowerCase().includes(query)) {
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
          <h1 className="text-3xl font-bold text-foreground">MOU Archive</h1>
          <p className="text-muted-foreground mt-1">Link signed agreements, invoices, and deliverables.</p>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <FileSignature className="mr-2 h-4 w-4" /> Draft New MOU
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Total MOUs</p>
          <p className="text-3xl font-bold text-foreground mt-1">24</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Active / Signed</p>
          <p className="text-3xl font-bold text-success mt-1">18</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Pending Signatures</p>
          <p className="text-3xl font-bold text-warning mt-1">4</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Expired</p>
          <p className="text-3xl font-bold text-destructive mt-1">2</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Input
            placeholder="Search by MOU ID, Title, or Invoice..."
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
            <SelectItem value="signed">Signed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* MOU Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">MOU ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Title / Agreement</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Linked Invoice</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Deliverable ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Signatories</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredRecords.map((record, i) => (
              <tr key={i} className="hover:bg-secondary/30">
                <td className="px-4 py-3 text-foreground font-medium">{record.id}</td>
                <td className="px-4 py-3 text-foreground">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    {record.title}
                  </div>
                </td>
                <td className="px-4 py-3 text-accent font-medium">{record.linkedInvoice}</td>
                <td className="px-4 py-3 text-muted-foreground">{record.deliverableId}</td>
                <td className="px-4 py-3 text-muted-foreground text-sm">{record.signatories}</td>
                <td className="px-4 py-3 text-muted-foreground">{record.date}</td>
                <td className="px-4 py-3">
                  <StatusBadge 
                    status={record.status === "signed" ? "success" : record.status === "pending" ? "warning" : "error"}
                    label={record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredRecords.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            No MOU records found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}