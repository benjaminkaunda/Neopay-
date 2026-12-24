import { useState, useMemo } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Check, ChevronDown, CalendarIcon, Upload } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const proofData = [
  { day: "S", value: 4000 },
  { day: "M", value: 6000 },
  { day: "T", value: 8000 },
  { day: "W", value: 12000 },
  { day: "T", value: 14000 },
  { day: "F", value: 16000 },
  { day: "S", value: 15000 },
  { day: "S", value: 14000 },
];

const allProofSnapshot = [
  { uip: "VO41", method: "Voice2Pay", timestamp: "8.01,10 40", location: "Nairobi", hash: "5/7", status: "Approved" as const },
  { uip: "U8610-", method: "Scan2Pay", timestamp: "31.12, 2034", location: "Mombasa", hash: "2/7", status: "Approved" as const },
  { uip: "U8023-", method: "Eye2Pay", timestamp: "31.10 17 45", location: "Nairobi", hash: "2/7", status: "Approved" as const },
  { uip: "U2437", method: "Loan Repayment", timestamp: "31.12, 96. 16", location: "Mombasa", hash: "6/7", status: "Approved" as const },
  { uip: "U6802-", method: "Bank Payout", timestamp: "31.12, 16. 10", location: "Nairobi", hash: "6/7", status: "Approved" as const },
  { uip: "U8295-", method: "QRCode", timestamp: "30 12.20 24", location: "Nairobi", hash: "7/7", status: "Approved" as const },
  { uip: "U1234", method: "Voice2Pay", timestamp: "29.12, 14 30", location: "Kisumu", hash: "4/7", status: "Pending" as const },
  { uip: "U5678", method: "Scan2Pay", timestamp: "28.12, 11 20", location: "Nairobi", hash: "3/7", status: "Invalid" as const },
];

const payableEvidence = [
  { id: "EV-001", payableRef: "DEV-INV-001", developer: "Josh (Frontend Dev)", type: "Screenshot", description: "Dashboard integration completion proof", uploaded: "Dec 24, 2026", status: "verified" as const },
  { id: "EV-002", payableRef: "DEV-INV-002", developer: "CloudServe Ltd", type: "PDF Contract", description: "Signed SLA and invoice match", uploaded: "Dec 23, 2026", status: "verified" as const },
  { id: "EV-003", payableRef: "DEV-INV-003", developer: "Sarah (UI Designer)", type: "Figma Link", description: "Design handoff files", uploaded: "Dec 22, 2026", status: "pending" as const },
];

const layers = [
  "Layer 1 - TX Metadata Check",
  "Layer 2 - User Credentials",
  "Layer 3 - Method Specific Data",
  "Layer 4 - Origin ID (U.DL. Verify)",
  "Layer 5 - Engagement Details",
  "Layer 6 - Location Proximity",
  "Layer 7 - Hash Proof Match",
];

const layerDetails = [
  { layer: 1, name: "TX Metadata Check", description: "Transaction metadata validation", verified: 53400, total: 53400, percentage: 100 },
  { layer: 2, name: "User Credentials", description: "User authentication and credentials", verified: 53200, total: 53400, percentage: 99.6 },
  { layer: 3, name: "Method Specific Data", description: "Payment method specific validation", verified: 53000, total: 53400, percentage: 99.3 },
  { layer: 4, name: "Origin ID Verification", description: "Origin ID and document verification", verified: 52800, total: 53400, percentage: 98.9 },
  { layer: 5, name: "Engagement Details", description: "User engagement and interaction data", verified: 52600, total: 53400, percentage: 98.5 },
  { layer: 6, name: "Location Proximity", description: "Geographic location validation", verified: 52400, total: 53400, percentage: 98.1 },
  { layer: 7, name: "Hash Proof Match", description: "Cryptographic hash verification", verified: 50920, total: 53400, percentage: 95.4 },
];

export default function ProofCenter() {
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: new Date(2024, 2, 31),
    to: new Date(2024, 3, 6),
  });
  const [selectedMethod, setSelectedMethod] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedLayer, setSelectedLayer] = useState<string>("all");

  // Extract unique values
  const methods = useMemo(() => {
    const unique = Array.from(new Set(allProofSnapshot.map(p => p.method)));
    return unique.sort();
  }, []);

  const locations = useMemo(() => {
    const unique = Array.from(new Set(allProofSnapshot.map(p => p.location)));
    return unique.sort();
  }, []);

  // Filter proof snapshot
  const filteredProofSnapshot = useMemo(() => {
    return allProofSnapshot.filter(proof => {
      if (selectedMethod !== "all" && proof.method !== selectedMethod) return false;
      if (selectedLocation !== "all" && proof.location !== selectedLocation) return false;
      if (selectedStatus !== "all" && proof.status.toLowerCase() !== selectedStatus) return false;
      if (selectedLayer !== "all") {
        const layerNum = parseInt(selectedLayer);
        const proofLayer = parseInt(proof.hash.split("/")[0]);
        if (proofLayer !== layerNum) return false;
      }
      return true;
    });
  }, [selectedMethod, selectedLocation, selectedStatus, selectedLayer]);

  const formatDateRange = () => {
    if (dateRange.from && dateRange.to) {
      return `${format(dateRange.from, "MMM d, yyyy")} – ${format(dateRange.to, "MMM d, yyyy")}`;
    }
    if (dateRange.from) {
      return `From ${format(dateRange.from, "MMM d, yyyy")}`;
    }
    return "Select date range";
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-accent-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">7-Layer Proof Center</h1>
            <p className="text-muted-foreground">Proof of transaction integrity, origin and engagement across NeoPay Methods</p>
          </div>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-[240px] justify-start text-left font-normal bg-secondary border-border",
                !dateRange.from && !dateRange.to && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {formatDateRange()}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange.from}
              selected={{ from: dateRange.from, to: dateRange.to }}
              onSelect={(range: { from: Date | undefined; to: Date | undefined } | undefined) => {
                setDateRange({
                  from: range?.from,
                  to: range?.to,
                });
              }}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Transactions" value="53,400" />
        <StatCard title="Validated Proofs" value="50,920" />
        <StatCard title="Approval Rate" value="95.4%" variant="accent" />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Bar Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Proofs Generated by Day</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={proofData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis hide />
                <Bar dataKey="value" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Validation Summary */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Validation Summary</h3>
          <Progress value={95.4} className="h-3 bg-secondary mb-6" />
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Approval</span>
              <span className="text-foreground">95.4%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Missing</span>
              <span className="text-foreground">2.3%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Invalid</span>
              <span className="text-foreground">2.3%</span>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="font-medium text-foreground mb-3">Layer Highlights</h4>
            <div className="space-y-2">
              {layers.map((layer, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-success" />
                  <span className="text-muted-foreground">{layer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="layers">Layer Details</TabsTrigger>
          <TabsTrigger value="validation">Validation</TabsTrigger>
          <TabsTrigger value="evidence">Payable Evidence</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">7-Layer Proof Snapshot</h3>
              <div className="flex gap-2">
                <Select value={selectedMethod} onValueChange={setSelectedMethod}>
                  <SelectTrigger className="w-[140px] bg-secondary border-border">
                    <SelectValue placeholder="Method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Methods</SelectItem>
                    {methods.map((method) => (
                      <SelectItem key={method} value={method}>{method}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger className="w-[140px] bg-secondary border-border">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>{location}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[140px] bg-secondary border-border">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="invalid">Invalid</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedLayer} onValueChange={setSelectedLayer}>
                  <SelectTrigger className="w-[120px] bg-secondary border-border">
                    <SelectValue placeholder="Layer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Layers</SelectItem>
                    {[1, 2, 3, 4, 5, 6, 7].map((layer) => (
                      <SelectItem key={layer} value={layer.toString()}>Layer {layer}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">UIP</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Method</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Timestamp</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Location</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Hash Proof</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredProofSnapshot.map((item, i) => (
                    <tr key={i} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground">{item.uip}</td>
                      <td className="px-4 py-3 text-accent">{item.method}</td>
                      <td className="px-4 py-3 text-muted-foreground">{item.timestamp}</td>
                      <td className="px-4 py-3 text-foreground">{item.location}</td>
                      <td className="px-4 py-3 text-foreground">{item.hash}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={item.status === "Approved" ? "success" : item.status === "Pending" ? "warning" : "error"}
                          label={item.status}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Layer Details Tab */}
        <TabsContent value="layers" className="mt-6">
          <div className="space-y-4">
            {layerDetails.map((layer) => (
              <div key={layer.layer} className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{layer.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{layer.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{layer.percentage}%</p>
                    <p className="text-xs text-muted-foreground">{layer.verified.toLocaleString()} / {layer.total.toLocaleString()}</p>
                  </div>
                </div>
                <Progress value={layer.percentage} className="h-2 bg-secondary" />
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Validation Tab */}
        <TabsContent value="validation" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Validation Summary</h3>
              <Progress value={95.4} className="h-3 bg-secondary mb-6" />
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Approval</span>
                  <span className="text-foreground font-semibold">95.4%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Missing</span>
                  <span className="text-foreground font-semibold">2.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Invalid</span>
                  <span className="text-foreground font-semibold">2.3%</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Layer Highlights</h3>
              <div className="space-y-2">
                {layers.map((layer, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-success" />
                    <span className="text-muted-foreground">{layer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Payable Evidence Tab */}
        <TabsContent value="evidence" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Payable Evidence Repository</h3>
                <p className="text-sm text-muted-foreground">Supporting documentation for developer and supplier payouts.</p>
              </div>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Upload className="mr-2 h-4 w-4" /> Upload New Evidence
              </Button>
            </div>

            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Evidence ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Linked Payable</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Developer / Supplier</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Description</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Uploaded</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {payableEvidence.map((evidence, i) => (
                    <tr key={i} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground font-medium">{evidence.id}</td>
                      <td className="px-4 py-3 text-accent font-medium">{evidence.payableRef}</td>
                      <td className="px-4 py-3 text-foreground">{evidence.developer}</td>
                      <td className="px-4 py-3 text-muted-foreground">{evidence.type}</td>
                      <td className="px-4 py-3 text-muted-foreground text-sm max-w-xs truncate">{evidence.description}</td>
                      <td className="px-4 py-3 text-muted-foreground">{evidence.uploaded}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={evidence.status === "verified" ? "success" : "warning"}
                          label={evidence.status.charAt(0).toUpperCase() + evidence.status.slice(1)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}