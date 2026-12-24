import { useState, useMemo } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Search, User, Calendar, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import { toast } from "sonner";

type Payout = {
  id: string;
  uid: string;
  requested: string;
  date: string;
  method: string;
  recipient: string;
  amount: string;
  status: "pending" | "approved" | "rejected" | "needs_review" | "processing";
};

const initialPayouts: Payout[] = [
  { id: "1", uid: "316845112", requested: "08:12", date: "2024-12-15", method: "M-Pesa", recipient: "John", amount: "€35.00", status: "pending" },
  { id: "2", uid: "Filoc866", requested: "10:45", date: "2024-12-15", method: "Bank Transfer", recipient: "Mary", amount: "€100.00", status: "pending" },
  { id: "3", uid: "31664661", requested: "10:30", date: "2024-12-15", method: "NeoCard", recipient: "Daniel", amount: "€25.00", status: "pending" },
  { id: "4", uid: "MXV8C70", requested: "08:12", date: "2024-12-15", method: "M-Pesa", recipient: "Maxim", amount: "€35.00", status: "pending" },
  { id: "5", uid: "31960213", requested: "10:00", date: "2024-12-15", method: "NeoCard", recipient: "Tom", amount: "€50.00", status: "needs_review" },
  { id: "6", uid: "EV249528", requested: "08:00", date: "2024-12-15", method: "Bank Transfer", recipient: "Jacoba", amount: "€100.00", status: "needs_review" },
  { id: "7", uid: "22297631", requested: "23:00", date: "2024-12-14", method: "M-Pesa", recipient: "Brian", amount: "€25.00", status: "processing" },
  { id: "8", uid: "31665058", requested: "11:55", date: "2024-12-14", method: "NeoCard", recipient: "Pat", amount: "€75.00", status: "pending" },
  { id: "9", uid: "A1784688", requested: "14:40", date: "2024-12-14", method: "Bank Transfer", recipient: "Max", amount: "€25.00", status: "needs_review" },
  { id: "10", uid: "B2895123", requested: "09:20", date: "2024-12-16", method: "M-Pesa", recipient: "Sarah", amount: "€45.00", status: "pending" },
  { id: "11", uid: "C3906234", requested: "15:30", date: "2024-12-16", method: "NeoCard", recipient: "Emma", amount: "€60.00", status: "processing" },
];

export default function PayoutQueue() {
  const [payouts, setPayouts] = useState<Payout[]>(initialPayouts);
  const [searchQuery, setSearchQuery] = useState("");
  const [methodFilter, setMethodFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });

  // Owner Authorization State
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [pendingApprovalId, setPendingApprovalId] = useState<string | null>(null);
  const [ownerPin, setOwnerPin] = useState("");
  const [authError, setAuthError] = useState("");

  // Extract unique methods
  const methods = useMemo(() => {
    const unique = Array.from(new Set(payouts.map(p => p.method)));
    return unique.sort();
  }, [payouts]);

  // Filter payouts
  const filteredPayouts = useMemo(() => {
    return payouts.filter(payout => {
      if (methodFilter !== "all" && payout.method !== methodFilter) return false;
      if (statusFilter !== "all" && payout.status !== statusFilter) return false;

      if (dateRange.from || dateRange.to) {
        const payoutDate = new Date(payout.date);
        payoutDate.setHours(0, 0, 0, 0);
        if (dateRange.from) {
          const fromDate = new Date(dateRange.from);
          fromDate.setHours(0, 0, 0, 0);
          if (payoutDate < fromDate) return false;
        }
        if (dateRange.to) {
          const toDate = new Date(dateRange.to);
          toDate.setHours(23, 59, 59, 999);
          if (payoutDate > toDate) return false;
        }
      }

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!payout.uid.toLowerCase().includes(query) &&
            !payout.recipient.toLowerCase().includes(query) &&
            !payout.method.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [payouts, methodFilter, statusFilter, dateRange, searchQuery]);

  // Calculate stats
  const totalPayouts = useMemo(() => filteredPayouts.length, [filteredPayouts]);
  const totalAmount = useMemo(() => {
    return filteredPayouts.reduce((sum, payout) => {
      const amount = parseFloat(payout.amount.replace("€", "").replace(",", ""));
      return sum + (isNaN(amount) ? 0 : amount);
    }, 0);
  }, [filteredPayouts]);
  const needsAttention = useMemo(() => {
    return filteredPayouts.filter(p => p.status === "needs_review").length;
  }, [filteredPayouts]);
  const pendingCount = useMemo(() => {
    return filteredPayouts.filter(p => p.status === "pending").length;
  }, [filteredPayouts]);

  // Actual approval logic (only runs after PIN verification)
  const handleApprove = (payoutId: string) => {
    setPayouts(payouts.map(p => 
      p.id === payoutId ? { ...p, status: "approved" as const } : p
    ));
    toast.success("Owner authorized: Payout approved successfully");
  };

  const handleReject = (payoutId: string) => {
    setPayouts(payouts.map(p => 
      p.id === payoutId ? { ...p, status: "rejected" as const } : p
    ));
    toast.success("Payout rejected");
  };

  const handleResolveAll = () => {
    const needsReviewIds = payouts.filter(p => p.status === "needs_review").map(p => p.id);
    setPayouts(payouts.map(p => 
      needsReviewIds.includes(p.id) ? { ...p, status: "pending" as const } : p
    ));
    toast.success(`Resolved ${needsReviewIds.length} payout(s)`);
  };

  // Owner Authorization Handlers
  const initiateApproval = (payoutId: string) => {
    setPendingApprovalId(payoutId);
    setOwnerPin("");
    setAuthError("");
    setIsAuthDialogOpen(true);
  };

  const confirmOwnerApproval = () => {
    // Simulated Owner PIN check. In production, this would be a backend JWT/Session check.
    // The PIN for this demo is "1234"
    if (ownerPin === "1234") {
      if (pendingApprovalId) {
        handleApprove(pendingApprovalId);
      }
      setIsAuthDialogOpen(false);
    } else {
      setAuthError("Invalid Owner PIN. Access denied.");
    }
  };

  const formatDateRange = () => {
    if (dateRange.from && dateRange.to) {
      return `${format(dateRange.from, "MMM d")} - ${format(dateRange.to, "MMM d")}`;
    }
    if (dateRange.from) return `From ${format(dateRange.from, "MMM d")}`;
    if (dateRange.to) return `Until ${format(dateRange.to, "MMM d")}`;
    return "Date Range";
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Payout Queue</h1>
          <p className="text-muted-foreground">Review, approve, and reject payouts pending in the queue.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[200px] justify-start text-left font-normal bg-secondary border-border">
                <Calendar className="mr-2 h-4 w-4" />
                {formatDateRange()}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                initialFocus
                mode="range"
                defaultMonth={dateRange.from}
                selected={{ from: dateRange.from, to: dateRange.to }}
                onSelect={(range) => setDateRange({ from: range?.from, to: range?.to })}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
          <Select value={methodFilter} onValueChange={setMethodFilter}>
            <SelectTrigger className="w-[160px] bg-secondary border-border">
              <SelectValue placeholder="Method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Methods</SelectItem>
              {methods.map((method) => (
                <SelectItem key={method} value={method}>{method}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px] bg-secondary border-border">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="needs_review">Needs Review</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search UID, recipient..."
              className="pl-10 bg-secondary border-border"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Payouts" value={totalPayouts.toString()} subtitle={`${pendingCount} pending`} />
        <StatCard title="Total Amount" value={`€${totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} subtitle="In queue" />
        <StatCard title="Average Amount" value={totalPayouts > 0 ? `€${(totalAmount / totalPayouts).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "€0.00"} subtitle="Per payout" />
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Requires Attention</p>
          <p className="text-3xl font-semibold text-foreground mt-1">{needsAttention}</p>
          <Button className="mt-3 h-8 text-xs" variant="outline" onClick={handleResolveAll} disabled={needsAttention === 0}>
            Resolve Now
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">UID</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Requested</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Method</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Recipient</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPayouts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                    No payouts found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredPayouts.map((payout) => (
                  <tr key={payout.id} className="hover:bg-secondary/30">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground font-medium">{payout.uid}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{payout.requested}</td>
                    <td className="px-6 py-4 text-foreground">{payout.method}</td>
                    <td className="px-6 py-4 text-foreground">{payout.recipient}</td>
                    <td className="px-6 py-4 text-foreground font-semibold">{payout.amount}</td>
                    <td className="px-6 py-4">
                      <StatusBadge 
                        status={
                          payout.status === "approved" ? "success" :
                          payout.status === "rejected" ? "error" :
                          payout.status === "processing" ? "pending" :
                          payout.status === "needs_review" ? "warning" :
                          "pending"
                        }
                        label={
                          payout.status === "needs_review" ? "Needs Review" :
                          payout.status.charAt(0).toUpperCase() + payout.status.slice(1)
                        }
                      />
                    </td>
                    <td className="px-6 py-4">
                      {payout.status === "pending" || payout.status === "needs_review" ? (
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-7 text-xs border-primary/50 text-primary hover:bg-primary/10"
                            onClick={() => initiateApproval(payout.id)}
                          >
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-7 text-xs border-destructive/50 text-destructive hover:bg-destructive/10"
                            onClick={() => handleReject(payout.id)}
                          >
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Owner Authorization Dialog */}
      <Dialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-accent" />
              Owner Authorization Required
            </DialogTitle>
            <DialogDescription>
              Only the authorized account owner can approve payouts. Please enter your secure PIN to proceed.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="owner-pin">Owner PIN</Label>
              <Input
                id="owner-pin"
                type="password"
                placeholder="Enter 4-digit PIN"
                value={ownerPin}
                onChange={(e) => {
                  setOwnerPin(e.target.value);
                  setAuthError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && confirmOwnerApproval()}
                className={authError ? "border-destructive" : ""}
              />
              {authError && <p className="text-xs text-destructive">{authError}</p>}
              <p className="text-xs text-muted-foreground">Demo PIN: <span className="font-mono text-accent">1234</span></p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAuthDialogOpen(false)}>Cancel</Button>
            <Button onClick={confirmOwnerApproval} className="bg-accent text-accent-foreground hover:bg-accent/90">Authorize & Approve</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}