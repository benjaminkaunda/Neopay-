import { useState, useMemo } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { MiniChart } from "@/components/dashboard/MiniChart";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronDown, Download, Search, FileText, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import jsPDF from "jspdf";

const allReports = [
  { id: 1, name: "Revenue Summary", type: "Financial", month: "April 2024", status: "completed" as const, size: "2.4 MB", format: "PDF" },
  { id: 2, name: "User Activity", type: "Activity", month: "April 2024", status: "completed" as const, size: "1.8 MB", format: "PDF" },
  { id: 3, name: "Transaction Overview", type: "Financial", month: "August 2024", status: "pending" as const, size: "—", format: "—" },
  { id: 4, name: "Escrow Balance", type: "Financial", month: "July 2024", status: "completed" as const, size: "3.1 MB", format: "PDF" },
  { id: 5, name: "Loan Portfolio", type: "Financial", month: "August 2023", status: "pending" as const, size: "—", format: "—" },
  { id: 6, name: "Sponsor Performance", type: "Activity", month: "August 2023", status: "completed" as const, size: "2.9 MB", format: "PDF" },
  { id: 7, name: "Reports Generated", type: "Activity", month: "May 2023", status: "pending" as const, size: "—", format: "—" },
  { id: 8, name: "Audit Log", type: "Activity", month: "March 2023", status: "completed" as const, size: "4.2 MB", format: "PDF" },
  { id: 9, name: "Payment Methods Analysis", type: "Financial", month: "June 2024", status: "completed" as const, size: "1.5 MB", format: "PDF" },
  { id: 10, name: "User Engagement", type: "Activity", month: "May 2024", status: "completed" as const, size: "2.1 MB", format: "PDF" },
];

const chartData = [
  { value: 5 }, { value: 8 }, { value: 12 }, { value: 15 }, 
  { value: 18 }, { value: 22 }, { value: 28 }, { value: 32 },
];

export default function Reports() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<typeof allReports[0] | null>(null);

  // Extract unique values
  const reportTypes = useMemo(() => {
    const unique = Array.from(new Set(allReports.map(r => r.type)));
    return unique.sort();
  }, []);

  const reportMonths = useMemo(() => {
    const unique = Array.from(new Set(allReports.map(r => r.month)));
    return unique.sort().reverse();
  }, []);

  // Filter reports
  const filteredReports = useMemo(() => {
    return allReports.filter(report => {
      // Type filter
      if (typeFilter !== "all" && report.type !== typeFilter) return false;

      // Month filter
      if (monthFilter !== "all" && report.month !== monthFilter) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!report.name.toLowerCase().includes(query) &&
            !report.type.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [typeFilter, monthFilter, searchQuery]);

  // Filter by tab
  const getTabReports = (tab: string) => {
    if (tab === "all") return filteredReports;
    if (tab === "financial") return filteredReports.filter(r => r.type === "Financial");
    if (tab === "activity") return filteredReports.filter(r => r.type === "Activity");
    return filteredReports;
  };

  const handleDownload = (report: typeof allReports[0], event?: React.MouseEvent) => {
    // Prevent any default behavior
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    try {
      const isPending = report.status === "pending";
      
      // Generate PDF using jsPDF
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      let yPosition = margin;

      // Helper function to add text with word wrap
      const addText = (text: string, fontSize: number, isBold: boolean = false, color: [number, number, number] = [0, 0, 0]) => {
        doc.setFontSize(fontSize);
        doc.setFont("helvetica", isBold ? "bold" : "normal");
        doc.setTextColor(color[0], color[1], color[2]);
        
        const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
        lines.forEach((line: string) => {
          if (yPosition > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
          }
          doc.text(line, margin, yPosition);
          yPosition += fontSize * 0.5;
        });
        yPosition += 5;
      };

      // Header
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(24);
      doc.setFont("helvetica", "bold");
      doc.text("NEOPAY REPORT", pageWidth / 2, yPosition, { align: "center" });
      yPosition += 15;

      // Divider line
      doc.setLineWidth(0.5);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;

      // Report Information
      addText(`Report Name: ${report.name}`, 12, true);
      addText(`Report Type: ${report.type}`, 11);
      addText(`Period: ${report.month}`, 11);
      addText(`Status: ${report.status}`, 11);
      addText(`Format: ${report.format}`, 11);
      addText(`File Size: ${report.size}`, 11);
      
      yPosition += 5;
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;

      // Report Summary Section
      if (isPending) {
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(255, 140, 0);
        doc.text("⚠️ PENDING REPORT ⚠️", margin, yPosition);
        yPosition += 10;
        
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(0, 0, 0);
        const pendingText = `This report is currently being generated and will be available shortly.\n\nThe final report will contain detailed information about ${report.name.toLowerCase()} for the period of ${report.month}.\n\nPlease check back later for the complete report.`;
        addText(pendingText, 10);
      } else {
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("REPORT SUMMARY", margin, yPosition);
        yPosition += 10;
        
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        const summaryText = `This report contains detailed information about ${report.name.toLowerCase()} for the period of ${report.month}.`;
        addText(summaryText, 10);
      }

      yPosition += 5;
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;

      // Report Details
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("Report Details:", margin, yPosition);
      yPosition += 8;
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      addText(`• Generated by NeoPay Dashboard`, 10);
      addText(`• Generation Date: ${new Date().toLocaleDateString()}`, 10);
      addText(`• Report ID: ${report.id}`, 10);
      addText(`• Status: ${report.status === "completed" ? "Ready" : "Pending - In Progress"}`, 10);

      if (isPending) {
        yPosition += 5;
        doc.setFontSize(9);
        doc.setTextColor(150, 150, 150);
        addText("NOTE: This is a placeholder report. The final report will be available once generation is complete.", 9);
      }

      // Footer
      const footerY = pageHeight - 20;
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.setFont("helvetica", "normal");
      doc.text(`© ${new Date().getFullYear()} NeoPay. All rights reserved.`, pageWidth / 2, footerY, { align: "center" });

      // Generate filename
      const filename = `${report.name.replace(/\s+/g, "_")}_${report.month.replace(/\s+/g, "_")}.pdf`;
      
      // Save the PDF
      doc.save(filename);
      
      toast.success(isPending ? `Downloaded placeholder PDF for ${report.name}` : `Downloaded PDF: ${report.name}`);
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download report. Please try again.");
    }
  };

  const handleView = (report: typeof allReports[0]) => {
    setSelectedReport(report);
    setViewDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-foreground">Reports Center</h1>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/50 bg-primary/10">
          <span className="text-sm text-primary">NeoPay</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Generated Reports" value="156" />
        <StatCard title="Reports Pending" value="8" />
        <StatCard title="Download Volume" value="2,430" />
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="all">All Reports</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="custom">Custom</TabsTrigger>
        </TabsList>

        {/* All Reports Tab */}
        <TabsContent value="all" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[140px] bg-secondary border-border">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {reportTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger className="w-[160px] bg-secondary border-border">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  {reportMonths.map((month) => (
                    <SelectItem key={month} value={month}>{month}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search for report..."
                  className="pl-10 bg-secondary border-border"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 rounded-xl border border-border bg-card overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Type</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Month</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {getTabReports("all").map((report) => (
                      <tr key={report.id} className="hover:bg-secondary/30">
                        <td className="px-4 py-3 text-foreground font-medium">{report.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{report.type}</td>
                        <td className="px-4 py-3 text-muted-foreground">{report.month}</td>
                        <td className="px-4 py-3">
                          <StatusBadge 
                            status={report.status === "completed" ? "success" : "warning"}
                            label={report.status === "completed" ? "Completed" : "Pending"}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 w-7 p-0"
                              onClick={() => handleView(report)}
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 w-7 p-0"
                              onClick={(e) => handleDownload(report, e)}
                              title={report.status === "pending" ? "Download Placeholder" : "Download"}
                              type="button"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm text-muted-foreground mb-2">Reports Generated</h3>
                  <div className="h-24">
                    <MiniChart data={chartData} />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>Mar '23</span>
                    <span>Sep</span>
                    <span>Nov</span>
                    <span>Mar '24</span>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-between"
                    onClick={() => {
                      const completed = allReports.filter(r => r.status === "completed");
                      if (completed.length === 0) {
                        toast.info("No completed reports to download.");
                        return;
                      }
                      // Download with a small delay between each to avoid browser blocking
                      completed.forEach((r, index) => {
                        setTimeout(() => {
                          handleDownload(r);
                        }, index * 300);
                      });
                      toast.success(`Downloading ${completed.length} report(s)...`);
                    }}
                  >
                    <span className="text-foreground">Download All Completed</span>
                    <Download className="h-4 w-4 text-muted-foreground" />
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-between"
                    onClick={() => {
                      const pending = allReports.filter(r => r.status === "pending");
                      if (pending.length === 0) {
                        toast.info("No pending reports to download.");
                        return;
                      }
                      // Download with a small delay between each to avoid browser blocking
                      pending.forEach((r, index) => {
                        setTimeout(() => {
                          handleDownload(r);
                        }, index * 300);
                      });
                      toast.success(`Downloading ${pending.length} placeholder report(s)...`);
                    }}
                  >
                    <span className="text-foreground">Download All Pending</span>
                    <Download className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Financial Tab */}
        <TabsContent value="financial" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger className="w-[160px] bg-secondary border-border">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  {reportMonths.map((month) => (
                    <SelectItem key={month} value={month}>{month}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search financial reports..."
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
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Month</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {getTabReports("financial").map((report) => (
                    <tr key={report.id} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground font-medium">{report.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{report.month}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={report.status === "completed" ? "success" : "warning"}
                          label={report.status === "completed" ? "Completed" : "Pending"}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0"
                            onClick={() => handleView(report)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0"
                            onClick={() => handleDownload(report)}
                            disabled={report.status === "pending"}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger className="w-[160px] bg-secondary border-border">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  {reportMonths.map((month) => (
                    <SelectItem key={month} value={month}>{month}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search activity reports..."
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
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Month</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {getTabReports("activity").map((report) => (
                    <tr key={report.id} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground font-medium">{report.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{report.month}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={report.status === "completed" ? "success" : "warning"}
                          label={report.status === "completed" ? "Completed" : "Pending"}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0"
                            onClick={() => handleView(report)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0"
                            onClick={() => handleDownload(report)}
                            disabled={report.status === "pending"}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Custom Tab */}
        <TabsContent value="custom" className="mt-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Create Custom Report</h3>
            <p className="text-muted-foreground mb-6">
              Generate custom reports based on your specific requirements. Select the data range, metrics, and format.
            </p>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Report Name</label>
                <Input placeholder="Enter report name" className="bg-secondary border-border" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Start Date</label>
                  <Input type="date" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">End Date</label>
                  <Input type="date" className="bg-secondary border-border" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Report Type</label>
                <Select>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="financial">Financial</SelectItem>
                    <SelectItem value="activity">Activity</SelectItem>
                    <SelectItem value="combined">Combined</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Format</label>
                <Select defaultValue="pdf">
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full">
                Generate Report
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* View Report Details Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedReport?.name}</DialogTitle>
            <DialogDescription>
              Report details and information
            </DialogDescription>
          </DialogHeader>
          {selectedReport && (
            <div className="py-4 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm text-muted-foreground">Type</label>
                  <p className="text-foreground font-medium">{selectedReport.type}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Month</label>
                  <p className="text-foreground font-medium">{selectedReport.month}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Status</label>
                  <div className="mt-1">
                    <StatusBadge 
                      status={selectedReport.status === "completed" ? "success" : "warning"}
                      label={selectedReport.status === "completed" ? "Completed" : "Pending"}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Format</label>
                  <p className="text-foreground font-medium">{selectedReport.format}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">File Size</label>
                  <p className="text-foreground font-medium">{selectedReport.size}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Description</p>
                <p className="text-foreground">
                  This report contains detailed information about {selectedReport.name.toLowerCase()}. 
                  {selectedReport.status === "completed" 
                    ? " The report is ready for download." 
                    : " The report is currently being generated and will be available shortly."}
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
              Close
            </Button>
            {selectedReport && (
              <Button 
                onClick={(e) => {
                  handleDownload(selectedReport, e);
                  setViewDialogOpen(false);
                }}
                type="button"
              >
                <Download className="mr-2 h-4 w-4" />
                {selectedReport.status === "pending" ? "Download Placeholder" : "Download"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
