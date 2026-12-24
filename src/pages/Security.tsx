import { useState, useMemo } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { MiniChart } from "@/components/dashboard/MiniChart";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, AlertTriangle, CheckCircle, Search, Eye, Shield, FileText } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import jsPDF from "jspdf";

type Alert = {
  id: string;
  type: string;
  date: string;
  status: "open" | "resolved" | "investigating";
  severity: "high" | "medium" | "low";
  description: string;
};

type Dispute = {
  id: string;
  date: string;
  user: string;
  amount: string;
  status: "open" | "resolved" | "in_review";
  reason: string;
};

const kycData = [
  { month: "Jan", value: 6 },
  { month: "Apr", value: 43 },
  { month: "Jul", value: 60 },
  { month: "Sep", value: 80 },
  { month: "Dec", value: 97 },
  { month: "Dec", value: 100 },
];

const initialAlerts: Alert[] = [
  { id: "ALERT-001", type: "High-Risk Login", date: "Jun 18, 10:13 am", status: "open", severity: "high", description: "Multiple failed login attempts detected from unusual location" },
  { id: "ALERT-002", type: "Chargeback", date: "Aug 13, 1:13 pm", status: "open", severity: "high", description: "Chargeback request received for transaction" },
  { id: "ALERT-003", type: "High-Risk Login", date: "Apr 3, 3:13 am", status: "investigating", severity: "medium", description: "Suspicious login activity detected" },
  { id: "ALERT-004", type: "Fraud Detection", date: "May 15, 2:45 pm", status: "resolved", severity: "high", description: "Potential fraud pattern identified and resolved" },
];

const initialDisputes: Dispute[] = [
  { id: "D1807854-823", date: "Oct 23, 5:58 pm", user: "John Doe", amount: "$1,303.74", status: "open", reason: "Unauthorized transaction" },
  { id: "B1305415-588", date: "Sep 8, 6:09 pm", user: "Jane Smith", amount: "$1,384.52", status: "in_review", reason: "Service not received" },
  { id: "P216455-4652", date: "Nov 18, 2:20 pm", user: "John Smith", amount: "$2,150.00", status: "open", reason: "Duplicate charge" },
  { id: "D1908234-124", date: "Dec 5, 10:30 am", user: "Alice Johnson", amount: "$850.25", status: "resolved", reason: "Refund processed" },
];

const documents = [
  { name: "Anti-Money Laundering Policy", type: "Policy", version: "v2.1", lastUpdated: "Nov 2024" },
  { name: "Data Protection Policy", type: "Policy", version: "v1.8", lastUpdated: "Oct 2024" },
  { name: "Regulatory Reporting Overview", type: "Report", version: "v3.0", lastUpdated: "Dec 2024" },
  { name: "PCI DSS Self-Assessment", type: "Assessment", version: "v4.2", lastUpdated: "Nov 2024" },
  { name: "User Consent Form", type: "Form", version: "v1.5", lastUpdated: "Sep 2024" },
];

export default function Security() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [disputes, setDisputes] = useState<Dispute[]>(initialDisputes);
  const [alertFilter, setAlertFilter] = useState("all");
  const [disputeFilter, setDisputeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewAlertDialogOpen, setViewAlertDialogOpen] = useState(false);
  const [viewDisputeDialogOpen, setViewDisputeDialogOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);

  // Filter alerts
  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      if (alertFilter !== "all" && alert.status !== alertFilter) return false;
      if (searchQuery && !alert.id.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !alert.type.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [alerts, alertFilter, searchQuery]);

  // Filter disputes
  const filteredDisputes = useMemo(() => {
    return disputes.filter(dispute => {
      if (disputeFilter !== "all" && dispute.status !== disputeFilter) return false;
      if (searchQuery && !dispute.id.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !dispute.user.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [disputes, disputeFilter, searchQuery]);

  const handleDownloadDocument = (doc: typeof documents[0]) => {
    try {
      const docContent = `${doc.name.toUpperCase()}
${"=".repeat(50)}

Document Type: ${doc.type}
Version: ${doc.version}
Last Updated: ${doc.lastUpdated}

${"=".repeat(50)}

DOCUMENT CONTENT
${"-".repeat(50)}

This document contains the ${doc.name.toLowerCase()} for NeoPay.

Document Details:
- Document Name: ${doc.name}
- Document Type: ${doc.type}
- Version: ${doc.version}
- Last Updated: ${doc.lastUpdated}
- Generated: ${new Date().toLocaleDateString()}

${"=".repeat(50)}
© ${new Date().getFullYear()} NeoPay. All rights reserved.
`;

      // Generate PDF
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 20;
      let yPosition = margin;

      pdf.setFontSize(18);
      pdf.setFont("helvetica", "bold");
      pdf.text(doc.name.toUpperCase(), pageWidth / 2, yPosition, { align: "center" });
      yPosition += 15;

      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      const lines = pdf.splitTextToSize(docContent, pageWidth - 2 * margin);
      lines.forEach((line: string) => {
        if (yPosition > pdf.internal.pageSize.getHeight() - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(line, margin, yPosition);
        yPosition += 7;
      });

      const filename = `${doc.name.replace(/\s+/g, "_")}_${doc.version}.pdf`;
      pdf.save(filename);
      toast.success(`Downloaded ${doc.name}`);
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download document");
    }
  };

  const handleResolveAlert = (alertId: string) => {
    setAlerts(alerts.map(a => a.id === alertId ? { ...a, status: "resolved" as const } : a));
    toast.success("Alert resolved");
  };

  const handleResolveDispute = (disputeId: string) => {
    setDisputes(disputes.map(d => d.id === disputeId ? { ...d, status: "resolved" as const } : d));
    toast.success("Dispute resolved");
  };

  return (
    <div className="space-y-6 animate-slide-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Compliance & Security</h1>
        <p className="text-muted-foreground">Monitor security alerts, compliance status, and access controls.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Alerts" value={alerts.filter(a => a.status === "open").length.toString()} />
        <StatCard title="KYC Completion Rate" value="97.2%" variant="accent" />
        <StatCard title="Disputes in Progress" value={disputes.filter(d => d.status === "open" || d.status === "in_review").length.toString()} />
        <StatCard title="Encrypted Transactions" value="128,450" />
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="security" className="w-full">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="disputes">Disputes</TabsTrigger>
        </TabsList>

        {/* Security Tab */}
        <TabsContent value="security" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Security Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-success" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-xs text-muted-foreground">Enabled for all admin accounts</p>
                    </div>
                  </div>
                  <StatusBadge status="success" label="Active" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-success" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Encryption</p>
                      <p className="text-xs text-muted-foreground">AES-256 encryption enabled</p>
                    </div>
                  </div>
                  <StatusBadge status="success" label="Active" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-warning" />
                    <div>
                      <p className="text-sm font-medium text-foreground">IP Whitelisting</p>
                      <p className="text-xs text-muted-foreground">Configure IP restrictions</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">Configure</Button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">KYC Verification</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={kycData}>
                    <defs>
                      <linearGradient id="kycGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                    <YAxis hide />
                    <Area type="monotone" dataKey="value" stroke="hsl(var(--muted-foreground))" strokeWidth={2} fill="url(#kycGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Compliance Tab */}
        <TabsContent value="compliance" className="mt-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Compliance Documents</h3>
            <div className="space-y-3">
              {documents.map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.type} • {doc.version} • Updated {doc.lastUpdated}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDownloadDocument(doc)}
                    className="h-8 w-8 p-0"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Alerts Tab */}
        <TabsContent value="alerts" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Select value={alertFilter} onValueChange={setAlertFilter}>
                <SelectTrigger className="w-[160px] bg-secondary border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>

              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search alerts..."
                  className="pl-10 bg-secondary border-border"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Alert ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Severity</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredAlerts.map((alert) => (
                    <tr key={alert.id} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground font-medium">{alert.id}</td>
                      <td className="px-4 py-3 text-foreground">{alert.type}</td>
                      <td className="px-4 py-3 text-muted-foreground">{alert.date}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={alert.severity === "high" ? "error" : alert.severity === "medium" ? "warning" : "success"}
                          label={alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={alert.status === "open" ? "warning" : alert.status === "resolved" ? "success" : "pending"}
                          label={alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            onClick={() => {
                              setSelectedAlert(alert);
                              setViewAlertDialogOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {alert.status === "open" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 text-xs"
                              onClick={() => handleResolveAlert(alert.id)}
                            >
                              Resolve
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Disputes Tab */}
        <TabsContent value="disputes" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Select value={disputeFilter} onValueChange={setDisputeFilter}>
                <SelectTrigger className="w-[160px] bg-secondary border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in_review">In Review</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>

              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search disputes..."
                  className="pl-10 bg-secondary border-border"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Dispute ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">User</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredDisputes.map((dispute) => (
                    <tr key={dispute.id} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground font-medium">{dispute.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{dispute.date}</td>
                      <td className="px-4 py-3 text-foreground">{dispute.user}</td>
                      <td className="px-4 py-3 text-foreground font-semibold">{dispute.amount}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={dispute.status === "open" ? "warning" : dispute.status === "resolved" ? "success" : "pending"}
                          label={dispute.status === "in_review" ? "In Review" : dispute.status.charAt(0).toUpperCase() + dispute.status.slice(1)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            onClick={() => {
                              setSelectedDispute(dispute);
                              setViewDisputeDialogOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {(dispute.status === "open" || dispute.status === "in_review") && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 text-xs"
                              onClick={() => handleResolveDispute(dispute.id)}
                            >
                              Resolve
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* View Alert Dialog */}
      <Dialog open={viewAlertDialogOpen} onOpenChange={setViewAlertDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedAlert?.type}</DialogTitle>
            <DialogDescription>
              Alert ID: {selectedAlert?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedAlert && (
            <div className="py-4 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-sm text-muted-foreground">Date</Label>
                  <p className="text-foreground font-medium">{selectedAlert.date}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Severity</Label>
                  <div className="mt-1">
                    <StatusBadge 
                      status={selectedAlert.severity === "high" ? "error" : selectedAlert.severity === "medium" ? "warning" : "success"}
                      label={selectedAlert.severity.charAt(0).toUpperCase() + selectedAlert.severity.slice(1)}
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Status</Label>
                  <div className="mt-1">
                    <StatusBadge 
                      status={selectedAlert.status === "open" ? "warning" : selectedAlert.status === "resolved" ? "success" : "pending"}
                      label={selectedAlert.status.charAt(0).toUpperCase() + selectedAlert.status.slice(1)}
                    />
                  </div>
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Description</Label>
                <p className="text-foreground mt-1">{selectedAlert.description}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewAlertDialogOpen(false)}>
              Close
            </Button>
            {selectedAlert && selectedAlert.status === "open" && (
              <Button onClick={() => {
                handleResolveAlert(selectedAlert.id);
                setViewAlertDialogOpen(false);
              }}>
                Resolve Alert
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Dispute Dialog */}
      <Dialog open={viewDisputeDialogOpen} onOpenChange={setViewDisputeDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Dispute Details</DialogTitle>
            <DialogDescription>
              Dispute ID: {selectedDispute?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedDispute && (
            <div className="py-4 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-sm text-muted-foreground">Date</Label>
                  <p className="text-foreground font-medium">{selectedDispute.date}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">User</Label>
                  <p className="text-foreground font-medium">{selectedDispute.user}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Amount</Label>
                  <p className="text-foreground font-medium text-lg">{selectedDispute.amount}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Status</Label>
                  <div className="mt-1">
                    <StatusBadge 
                      status={selectedDispute.status === "open" ? "warning" : selectedDispute.status === "resolved" ? "success" : "pending"}
                      label={selectedDispute.status === "in_review" ? "In Review" : selectedDispute.status.charAt(0).toUpperCase() + selectedDispute.status.slice(1)}
                    />
                  </div>
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Reason</Label>
                <p className="text-foreground mt-1">{selectedDispute.reason}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDisputeDialogOpen(false)}>
              Close
            </Button>
            {selectedDispute && (selectedDispute.status === "open" || selectedDispute.status === "in_review") && (
              <Button onClick={() => {
                handleResolveDispute(selectedDispute.id);
                setViewDisputeDialogOpen(false);
              }}>
                Resolve Dispute
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
