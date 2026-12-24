import { useState, useMemo } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ChevronDown, Search, Building, Landmark, Shield, CreditCard, Wallet, FileCheck } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const overdueData = [
  { month: "Nov", value: 2000 },
  { month: "Dec", value: 8000 },
  { month: "Jan", value: 22000 },
  { month: "Feb", value: 26000 },
  { month: "Apr", value: 28000 },
];

const allInvoices = [
  { id: "INV-00082", sponsor: "HeathFirst", sponsorIcon: Building, issueDate: "Apr 20, 2024", dueDate: "May 28, 2024", amount: "6,000", status: null },
  { id: "INV-00030", sponsor: "AllFord", sponsorIcon: Landmark, issueDate: "Apr 20, 2024", dueDate: "May 20, 2024", amount: "4,900", status: null },
  { id: "INV-00038", sponsor: "Digiterra", sponsorIcon: Shield, issueDate: "Apr 20, 2024", dueDate: "May 20, 2024", amount: "4,900", status: null },
  { id: "INV-00097", sponsor: "Fertis", sponsorIcon: CreditCard, issueDate: "May 21, 2024", dueDate: "May 20, 2024", amount: "4,900", status: null },
  { id: "INV-00082", sponsor: "Erfceance", sponsorIcon: Wallet, issueDate: "Apr 20, 2024", dueDate: "Feb 25, 2024", amount: null, status: "paid" as const },
  { id: "INV-00005", sponsor: "Sanalriet", sponsorIcon: Building, issueDate: "Apr 26, 2024", dueDate: "Feb 20, 2024", amount: null, status: "overdue" as const },
  { id: "INV-00037", sponsor: "Medrpare", sponsorIcon: Shield, issueDate: "Apr 20, 2024", dueDate: "Feb 20, 2024", amount: null, status: "overdue" as const },
  { id: "INV-00032", sponsor: "MediLoal", sponsorIcon: Landmark, issueDate: "Apr 16, 2024", dueDate: "Mar 30, 2022", amount: null, status: "paid" as const },
  { id: "INV-00023", sponsor: "Maxaro", sponsorIcon: CreditCard, issueDate: "Apr 16, 2024", dueDate: "Mar 31, 2024", amount: null, status: "paid" as const },
];

const payments = [
  { id: "PAY-00123", sponsor: "HeathFirst", amount: "€6,000", date: "May 15, 2024", method: "Bank Transfer", status: "completed" as const },
  { id: "PAY-00124", sponsor: "AllFord", amount: "€4,900", date: "May 10, 2024", method: "Credit Card", status: "completed" as const },
  { id: "PAY-00125", sponsor: "Digiterra", amount: "€4,900", date: "May 8, 2024", method: "Bank Transfer", status: "completed" as const },
  { id: "PAY-00126", sponsor: "Erfceance", amount: "€3,200", date: "Apr 28, 2024", method: "Credit Card", status: "completed" as const },
];

const summaryItems = [
  { label: "Overdue", value: "€2,214", count: 2 },
  { label: "Pending", value: "€15,800", count: 4 },
  { label: "Due This Week", value: "€4,118", count: 1 },
  { label: "Due Next Week", value: "€6,000", count: 1 },
  { label: "Paid This Month", value: "€19,000", count: 4 },
];

const developerPayables = [
  { 
    id: "DEV-INV-001", 
    name: "Josh (Frontend Dev)", 
    description: "NeoPay Dashboard Integration", 
    amount: "€1,200", 
    docStatus: "Attached", 
    approvalStatus: "pending" as const, 
    paymentStatus: "pending" as const 
  },
  { 
    id: "DEV-INV-002", 
    name: "CloudServe Ltd", 
    description: "AWS Infrastructure Setup", 
    amount: "€850", 
    docStatus: "Attached", 
    approvalStatus: "approved" as const, 
    paymentStatus: "paid" as const 
  },
  { 
    id: "DEV-INV-003", 
    name: "Sarah (UI Designer)", 
    description: "Figma to React Conversion", 
    amount: "€600", 
    docStatus: "Missing", 
    approvalStatus: "rejected" as const, 
    paymentStatus: "pending" as const 
  },
];

export default function Billing() {
  const [showFilter, setShowFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [billingSettingsOpen, setBillingSettingsOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedViewType, setSelectedViewType] = useState<string | null>(null);

  // Filter invoices
  const filteredInvoices = useMemo(() => {
    return allInvoices.filter(invoice => {
      // Show filter
      if (showFilter === "pending" && invoice.status !== null) return false;
      if (showFilter === "paid" && invoice.status !== "paid") return false;
      if (showFilter === "overdue" && invoice.status !== "overdue") return false;

      // Status filter
      if (statusFilter === "paid" && invoice.status !== "paid") return false;
      if (statusFilter === "overdue" && invoice.status !== "overdue") return false;
      if (statusFilter === "pending" && invoice.status !== null) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!invoice.id.toLowerCase().includes(query) &&
            !invoice.sponsor.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [showFilter, statusFilter, searchQuery]);

  // Filter invoices for view dialog
  const viewDialogInvoices = useMemo(() => {
    if (!selectedViewType) return [];
    
    return allInvoices.filter(invoice => {
      switch (selectedViewType) {
        case "Overdue":
          return invoice.status === "overdue";
        case "Pending":
          return invoice.status === null;
        case "Due This Week":
        case "Due Next Week":
          return invoice.status === null;
        case "Paid This Month":
          return invoice.status === "paid";
        default:
          return false;
      }
    });
  }, [selectedViewType]);

  const handleViewClick = (label: string) => {
    setSelectedViewType(label);
    setViewDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-foreground">Billing & Sponsor Invoicing</h1>
        <Button 
          variant="outline" 
          className="border-accent text-accent hover:bg-accent/10"
          onClick={() => setBillingSettingsOpen(true)}
        >
          Billing Settings
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Total Invoiced</p>
          <p className="text-4xl font-bold text-foreground mt-1">€82,750</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Outstanding Invoices</p>
          <p className="text-4xl font-bold text-foreground mt-1">€25,600</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Paid Invoices</p>
          <p className="text-4xl font-bold text-foreground mt-1">137</p>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="invoices" className="w-full">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="invoices">Sponsor Invoices</TabsTrigger>
          <TabsTrigger value="payables">Developer Payables</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Invoices Table */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Invoices</h3>
              
              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                <Select value={showFilter} onValueChange={setShowFilter}>
                  <SelectTrigger className="w-[140px] bg-secondary border-border">
                    <SelectValue placeholder="Show" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[140px] bg-secondary border-border">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>

                <div className="relative flex-1 min-w-[150px]">
                  <Input
                    placeholder="Search invoices..."
                    className="bg-secondary border-border pr-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              {/* Table */}
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Invoice</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Sponsor</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Issue Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredInvoices.map((invoice, i) => (
                      <tr key={i} className="hover:bg-secondary/30">
                        <td className="px-4 py-3 text-foreground">{invoice.id}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <invoice.sponsorIcon className="h-4 w-4 text-muted-foreground" />
                            <span className="text-foreground">{invoice.sponsor}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{invoice.issueDate}</td>
                        <td className="px-4 py-3 text-muted-foreground">{invoice.dueDate}</td>
                        <td className="px-4 py-3">
                          {invoice.amount ? (
                            <span className="text-foreground">{invoice.amount}</span>
                          ) : (
                            <StatusBadge 
                              status={invoice.status === "paid" ? "success" : "error"}
                              label={invoice.status === "paid" ? "Paid" : "Overdue"}
                            />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Overdue Invoices Chart & Summary */}
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Overdue Invoices</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={overdueData}>
                      <XAxis 
                        dataKey="month" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} 
                      />
                      <YAxis hide />
                      <Bar dataKey="value" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>€10k</span>
                  <span>€28k</span>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 space-y-3">
                {summaryItems.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-foreground font-medium">{item.label}</span>
                      {item.count && <span className="text-xs text-muted-foreground">{item.count} items</span>}
                    </div>
                    <span className="text-foreground font-semibold">{item.value}</span>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-7 text-xs border-accent/50 text-accent"
                      onClick={() => handleViewClick(item.label)}
                    >
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Developer Payables Tab */}
        <TabsContent value="payables" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Developer & Supplier Payables</h3>
                <p className="text-sm text-muted-foreground">Manage and approve payments for developers and suppliers.</p>
              </div>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                + Add New Payable
              </Button>
            </div>

            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Reference</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Developer / Supplier</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Description</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Docs</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Approval</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {developerPayables.map((payable, i) => (
                    <tr key={i} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground font-medium">{payable.id}</td>
                      <td className="px-4 py-3 text-foreground">{payable.name}</td>
                      <td className="px-4 py-3 text-muted-foreground max-w-xs truncate">{payable.description}</td>
                      <td className="px-4 py-3 text-foreground font-semibold">{payable.amount}</td>
                      <td className="px-4 py-3">
                        {payable.docStatus === "Attached" ? (
                          <span className="text-xs text-success flex items-center gap-1">
                            <FileCheck className="h-3 w-3" /> Attached
                          </span>
                        ) : (
                          <span className="text-xs text-destructive">Missing</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={payable.approvalStatus === "approved" ? "success" : payable.approvalStatus === "rejected" ? "error" : "warning"}
                          label={payable.approvalStatus.charAt(0).toUpperCase() + payable.approvalStatus.slice(1)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={payable.paymentStatus === "paid" ? "success" : "warning"}
                          label={payable.paymentStatus.charAt(0).toUpperCase() + payable.paymentStatus.slice(1)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="mt-6">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">Payment History</h3>
              <p className="text-sm text-muted-foreground">Recent payments received from sponsors</p>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Payment ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Sponsor</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Method</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payments.map((payment, i) => (
                  <tr key={i} className="hover:bg-secondary/30">
                    <td className="px-4 py-3 text-foreground">{payment.id}</td>
                    <td className="px-4 py-3 text-foreground">{payment.sponsor}</td>
                    <td className="px-4 py-3 text-foreground font-semibold">{payment.amount}</td>
                    <td className="px-4 py-3 text-muted-foreground">{payment.date}</td>
                    <td className="px-4 py-3 text-muted-foreground">{payment.method}</td>
                    <td className="px-4 py-3">
                      <StatusBadge 
                        status={payment.status === "completed" ? "success" : "warning"}
                        label={payment.status === "completed" ? "Completed" : "Pending"}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Billing Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Invoiced (All Time)</span>
                  <span className="text-2xl font-bold text-foreground">€82,750</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Collected</span>
                  <span className="text-xl font-semibold text-success">€57,150</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Outstanding</span>
                  <span className="text-xl font-semibold text-destructive">€25,600</span>
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Collection Rate</span>
                    <span className="text-lg font-semibold text-foreground">69.1%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Invoice INV-00082 paid</span>
                  <span className="text-muted-foreground">2 days ago</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Invoice INV-00030 issued</span>
                  <span className="text-muted-foreground">5 days ago</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Payment received from AllFord</span>
                  <span className="text-muted-foreground">1 week ago</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Invoice INV-00037 marked overdue</span>
                  <span className="text-muted-foreground">2 weeks ago</span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Billing Settings Dialog */}
      <Dialog open={billingSettingsOpen} onOpenChange={setBillingSettingsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Billing Settings</DialogTitle>
            <DialogDescription>
              Configure billing preferences, payment terms, and invoice settings.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-invoice">Auto-generate Invoices</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically create invoices for sponsors at the end of each billing cycle
                  </p>
                </div>
                <Switch id="auto-invoice" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Send email notifications when invoices are issued or overdue
                  </p>
                </div>
                <Switch id="email-notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="payment-reminders">Payment Reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically send payment reminders before due dates
                  </p>
                </div>
                <Switch id="payment-reminders" defaultChecked />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="space-y-2">
                <Label htmlFor="payment-terms">Default Payment Terms (days)</Label>
                <Input id="payment-terms" type="number" defaultValue="30" className="max-w-[200px]" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Default Currency</Label>
                <Select defaultValue="eur">
                  <SelectTrigger id="currency" className="max-w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eur">EUR (€)</SelectItem>
                    <SelectItem value="usd">USD ($)</SelectItem>
                    <SelectItem value="gbp">GBP (£)</SelectItem>
                    <SelectItem value="kes">KES (KSh)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                <Input id="tax-rate" type="number" defaultValue="0" className="max-w-[200px]" />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="space-y-2">
                <Label htmlFor="billing-email">Billing Email</Label>
                <Input id="billing-email" type="email" placeholder="billing@neopay.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="billing-address">Billing Address</Label>
                <Input id="billing-address" placeholder="Enter billing address" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBillingSettingsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setBillingSettingsOpen(false)}>
              Save Settings
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Invoice Details Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedViewType} Invoices</DialogTitle>
            <DialogDescription>
              {viewDialogInvoices.length} invoice{viewDialogInvoices.length !== 1 ? 's' : ''} found
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {viewDialogInvoices.length > 0 ? (
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Invoice</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Sponsor</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Issue Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {viewDialogInvoices.map((invoice, i) => (
                      <tr key={i} className="hover:bg-secondary/30">
                        <td className="px-4 py-3 text-foreground">{invoice.id}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <invoice.sponsorIcon className="h-4 w-4 text-muted-foreground" />
                            <span className="text-foreground">{invoice.sponsor}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{invoice.issueDate}</td>
                        <td className="px-4 py-3 text-muted-foreground">{invoice.dueDate}</td>
                        <td className="px-4 py-3">
                          {invoice.amount ? (
                            <span className="text-foreground">{invoice.amount}</span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {invoice.status ? (
                            <StatusBadge 
                              status={invoice.status === "paid" ? "success" : "error"}
                              label={invoice.status === "paid" ? "Paid" : "Overdue"}
                            />
                          ) : (
                            <StatusBadge status="warning" label="Pending" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No invoices found for this category.
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
              Close
            </Button>
            <Button onClick={() => {
              setViewDialogOpen(false);
              // Set filters based on selected view type
              if (selectedViewType === "Overdue") {
                setShowFilter("overdue");
                setStatusFilter("overdue");
              } else if (selectedViewType === "Pending") {
                setShowFilter("pending");
                setStatusFilter("pending");
              }
            }}>
              View in Table
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}