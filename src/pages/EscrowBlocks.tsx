import { useState, useEffect, useRef } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { 
  Search, Heart, Clock, Building, Users, CheckCircle2, Lock, Unlock, 
  Trophy, Star, Zap, FileText, Shield, ExternalLink, Download, 
  Eye, Award, Target, TrendingUp, Activity, BarChart3, Sparkles,
  Gauge, Globe, Headphones, Video, Gift, Package, Timer, AlertCircle,
  GraduationCap, School, BookOpen, PlayCircle, Radio, RefreshCw,
  Mountain, Flag, Monitor, Fingerprint, Mic, UserCheck, Plane,
  Sparkle, Layers, CheckCircle, XCircle, Circle
} from "lucide-react";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function EscrowBlocks() {
  const [selectedSponsor, setSelectedSponsor] = useState("brightfuture");
  const [selectedBlock, setSelectedBlock] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("care");
  const [blockStatus, setBlockStatus] = useState("all");
  const [filterSponsor, setFilterSponsor] = useState("all");
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Mark initial load as complete after component mounts
    if (isInitialLoad) {
      setIsInitialLoad(false);
    }
  }, [isInitialLoad]);

  // Blocks data
  const blocksData = [
    {
      id: "kfc",
      name: "CareTV Early Morning",
      timeSlot: "6 AM - 10 AM",
      sponsor: "KFC",
      revenue: 52800,
      budgetSpent: 80,
      budgetTotal: 60,
      color: "bg-red-500",
      status: "active"
    },
    {
      id: "coc",
      name: "Airport Level 3",
      timeSlot: "10 AM - 12 PM",
      sponsor: "Coca Cola",
      revenue: 43500,
      budgetSpent: 72,
      budgetTotal: 72,
      color: "bg-red-500",
      status: "active"
    },
    {
      id: "neo",
      name: "Vending Evening Slot",
      timeSlot: "6 PM - 8 PM",
      sponsor: "NEOCARD",
      revenue: 27980,
      budgetSpent: 40,
      budgetTotal: 70,
      color: "bg-blue-500",
      status: "pending"
    },
    {
      id: "saf",
      name: "NeoCare Afternoons",
      timeSlot: "12 PM - 4 PM",
      sponsor: "Safaricom",
      revenue: 38000,
      budgetSpent: 85,
      budgetTotal: 33,
      color: "bg-green-500",
      status: "active"
    },
    {
      id: "car",
      name: "Airport Level 2",
      timeSlot: "2 PM - 4 PM",
      sponsor: "CARE 2",
      revenue: 19240,
      budgetSpent: 80,
      budgetTotal: 60,
      color: "bg-teal-500",
      status: "completed"
    }
  ];

  // Filter blocks based on selected filters
  const filteredBlocks = blocksData.filter(block => {
    if (blockStatus !== "all" && block.status !== blockStatus) return false;
    if (filterSponsor !== "all") {
      const sponsorMap: Record<string, string> = {
        "kfc": "KFC",
        "coca-cola": "Coca Cola",
        "neocard": "NEOCARD",
        "safaricom": "Safaricom",
        "care2": "CARE 2"
      };
      if (block.sponsor !== sponsorMap[filterSponsor]) return false;
    }
    return true;
  });

  // Handlers
  const handleBlockClick = (blockId: string, blockName: string) => {
    toast.success(`Viewing details for ${blockName}`, {
      description: "Block details opened"
    });
  };

  const handleFilterChange = (filterType: string, value: string) => {
    if (filterType === "status") {
      setBlockStatus(value);
      toast.info(`Filtered blocks by status: ${value}`);
    } else if (filterType === "sponsor") {
      setFilterSponsor(value);
      toast.info(`Filtered blocks by sponsor: ${value === "all" ? "All sponsors" : value}`);
    }
  };

  // Download functions
  const downloadPDF = (type: string, proofId?: string, blockId?: string) => {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      let yPosition = margin;

      // Helper function to add text with word wrap
      const addText = (text: string, fontSize: number, isBold: boolean = false) => {
        doc.setFontSize(fontSize);
        doc.setFont("helvetica", isBold ? "bold" : "normal");
        const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
        lines.forEach((line: string) => {
          if (yPosition > doc.internal.pageSize.getHeight() - margin) {
            doc.addPage();
            yPosition = margin;
          }
          doc.text(line, margin, yPosition);
          yPosition += fontSize * 0.5;
        });
      };

      // Generate content based on type
      let title = "";
      let content: string[] = [];
      let filename = "";

      switch (type) {
        case "audit-ready":
          title = "AUDIT READY / GDPR COMPLIANT REPORT";
          content = [
            "Generated: " + new Date().toLocaleString(),
            "",
            "AUDIT DETAILS",
            "=".repeat(50),
            "",
            "Block Type: Care Block Credits",
            "Sponsor: Insurance - Bank Health",
            "Industry: Healthcare Support",
            "",
            "COMPLIANCE STATUS",
            "-".repeat(50),
            "✓ GDPR Compliant",
            "✓ 7 Layer Proof ACTIVE",
            "✓ Full Audit Trail Available",
            "✓ Verified: DEF5678",
            "✓ PROOF ID: ABC1234",
            "",
            "STATISTICS",
            "-".repeat(50),
            "Care Moments Logged: 903",
            "Views: 62",
            "Unique Participants: 2,941",
            "",
            "AUDIT INFORMATION",
            "-".repeat(50),
            "This document certifies that all transactions and activities",
            "within the Care Block Credits system are fully auditable and",
            "GDPR compliant. All data processing follows the 7-Layer Proof",
            "system ensuring complete transparency and verifiability.",
            "",
            "Proof includes UID, Time, Location, and Sponsor Hash.",
          ];
          filename = "Audit_Ready_GDPR_Compliant_Report.pdf";
          break;

        case "school-license-pdf":
          title = "SCHOOL YEAR LICENSE AUDIT REPORT";
          content = [
            "Generated: " + new Date().toLocaleString(),
            "",
            "LICENSE DETAILS",
            "=".repeat(50),
            "",
            "License Type: Annual School License",
            "Duration: 12 months",
            "Scope: 1 school ~ 1 city",
            "Students: up to 1,000",
            "Credits Required: 10,000 SchoolCredits™",
            "Proof ID: SCH-70-4935",
            "",
            "PROOF STATUS",
            "-".repeat(50),
            "✓ Status: Verified",
            "✓ Escrow: Active",
            "✓ Unlock-model: Proof-based",
            "",
            "LICENSE INFORMATION",
            "-".repeat(50),
            "This license provides exclusive 12-month sponsor access",
            "for one school with up to 1,000 students. All activities",
            "are tracked with continuous proof and reporting.",
            "",
            "Trust & Compliance:",
            "• Proof status: Verified",
            "• Last Proof ID: SCH-70-4935",
            "• Audit trail: Complete",
            "",
            "METRICS",
            "-".repeat(50),
            "Schools licensed: 1",
            "Students covered: 0 - 1,000",
            "Actions logged: 0 - 10,000",
            "Trust Score: 9.4 / 10",
          ];
          filename = `School_License_Audit_${proofId || "SCH-70-4935"}.pdf`;
          break;

        case "school-license-csv": {
          const csvContent = [
            "Type,Value,Status",
            "License Type,Annual School License,Active",
            "Duration,12 months,Active",
            "Scope,1 school ~ 1 city,Active",
            "Students,0 - 1000,Active",
            "Credits Required,10000 SchoolCredits,Active",
            "Proof ID,SCH-70-4935,Verified",
            "Escrow Status,Active,Enabled",
            "Trust Score,9.4/10,High",
            "Schools Licensed,1,Active",
            "Actions Logged,0 - 10000,In Progress",
          ].join("\n");
          
          const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
          const link = document.createElement("a");
          const url = URL.createObjectURL(blob);
          link.setAttribute("href", url);
          link.setAttribute("download", `School_License_Data_${proofId || "SCH-70-4935"}.csv`);
          link.style.visibility = "hidden";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          toast.success("CSV downloaded", { description: `Audit data CSV: ${proofId || "SCH-70-4935"}` });
          return;
        }

        case "collectible-fomo-pdf":
          title = "COLLECTIBLE FOMO BLOCK REPORT";
          content = [
            "Generated: " + new Date().toLocaleString(),
            "",
            "BLOCK DETAILS",
            "=".repeat(50),
            "",
            "Block Type: Collectible FOMO Block Credits",
            "Block ID: " + (blockId || "FOMOB-0936"),
            "Status: Active",
            "",
            "PROGRESS",
            "-".repeat(50),
            "Completion: 87%",
            "Unlocked: 8,743 / 10,000",
            "Reveal Stage: 3 / 6",
            "Completion: 50%",
            "",
            "FOMO ACTIVITY",
            "-".repeat(50),
            "Participants Active: 312",
            "Reveals Completed: 48",
            "Audit Actions Logged: 1,204",
            "",
            "COLLECTIBLE TIERS",
            "-".repeat(50),
            "Bronze Collectible Tier C: Available",
            "Silver Collectible Tier B: Available",
            "Legendary Collectible Slab: In Progress (87%)",
            "",
            "ANTI-FRAUD",
            "-".repeat(50),
            "Anti-Fraud Confidence: High",
            "Verification Status: Active",
            "Proof System: 7-Layer Proof Enabled",
          ];
          filename = `Collectible_FOMO_Report_${blockId || "FOMOB-0936"}.pdf`;
          break;

        case "collectible-fomo-csv": {
          const csvContent2 = [
            "Metric,Value,Status",
            "Block ID," + (blockId || "FOMOB-0936") + ",Active",
            "Completion Percentage,87%,In Progress",
            "Unlocked,8743,Active",
            "Total Required,10000,Pending",
            "Reveal Stage,3/6,Active",
            "Stage Completion,50%,In Progress",
            "Participants Active,312,Active",
            "Reveals Completed,48,Completed",
            "Audit Actions Logged,1204,Verified",
            "Anti-Fraud Confidence,High,Verified",
          ].join("\n");
          
          const blob2 = new Blob([csvContent2], { type: "text/csv;charset=utf-8;" });
          const link2 = document.createElement("a");
          const url2 = URL.createObjectURL(blob2);
          link2.setAttribute("href", url2);
          link2.setAttribute("download", `Collectible_FOMO_Data_${blockId || "FOMOB-0936"}.csv`);
          link2.style.visibility = "hidden";
          document.body.appendChild(link2);
          link2.click();
          document.body.removeChild(link2);
          toast.success("CSV downloaded", { description: `Collectible FOMO data CSV: ${blockId || "FOMOB-0936"}` });
          return;
        }

        case "droneshow-proof-pdf":
          title = "DRONESHOW / MEDIA BLOCK PROOF REPORT";
          content = [
            "Generated: " + new Date().toLocaleString(),
            "",
            "BLOCK DETAILS",
            "=".repeat(50),
            "",
            "Block Type: DroneShow / Media Block Credits",
            "Proof ID: " + (proofId || "SCH-7D-G27A"),
            "Status: Active",
            "",
            "SPONSOR INFORMATION",
            "-".repeat(50),
            "Sponsor Value: ≈ €750K",
            "FOMO Window: 4 hours",
            "Scope: 1 selected city • 1 chosen event",
            "Students on Site: 600+",
            "Priority FOMO Time Slot: Active",
            "",
            "PROOF STATUS",
            "-".repeat(50),
            "✓ Proof Status: Locked",
            "✓ Last Proof ID: " + (proofId || "SCH-7D-G27A"),
            "✓ 7-Layer Proof: Enabled",
            "✓ Escrow: Active",
            "",
            "EXECUTION DETAILS",
            "-".repeat(50),
            "Execution Impact: Explosive Drone Show",
            "Live Media Moment: Active",
            "Event Set-Up: Safety Checks Passed",
            "Last FAA ID: FAA-62913-CK",
            "",
            "METRICS",
            "-".repeat(50),
            "Schools Licensed: 1",
            "Students Covered: 600+ on site",
            "Actions Logged: 6,000+ ignitions",
            "Trust Score: 9.4/10",
            "",
            "RECENT ACTIVITY",
            "-".repeat(50),
            "Live Status: Active",
            "7-Layer Proof: Verifiable",
            "FOMO Ignition Rate: 85+%",
            "",
            "AUDIT INFORMATION",
            "-".repeat(50),
            "This document certifies that all DroneShow activities",
            "are fully auditable with complete proof tracking.",
            "All media moments are verified with 7-Layer Proof system.",
          ];
          filename = `DroneShow_Proof_Report_${proofId || "SCH-7D-G27A"}.pdf`;
          break;

        case "school-fomo-proof-pdf":
          title = "SCHOOL FOMO BLOCK PROOF REPORT";
          content = [
            "Generated: " + new Date().toLocaleString(),
            "",
            "BLOCK DETAILS",
            "=".repeat(50),
            "",
            "Block Type: School FOMO Block Credits",
            "Proof ID: " + (proofId || "SCH-7D-B26C"),
            "Status: Active",
            "",
            "CONTEST INFORMATION",
            "-".repeat(50),
            "Contest Type: FOMO Contest",
            "Prize Pool: €1,000",
            "Unlock Goal: 10,000 ProofCredits",
            "Progress: 78.6% Complete (7,861 / 10,000)",
            "",
            "PROOF STATUS",
            "-".repeat(50),
            "✓ Proof Status: Locked",
            "✓ Last Proof ID: " + (proofId || "SCH-7D-B26C"),
            "✓ 7-Layer Proof: Enabled",
            "✓ Escrow: Active",
            "",
            "PROMO VENDING TOOLS",
            "-".repeat(50),
            "Promo Capsules: 7,611 Circases",
            "Proof ID: SCH-7D-826A",
            "Win Amount: €100 per capsule",
            "",
            "METRICS",
            "-".repeat(50),
            "Schools Licensed: 1",
            "Students Covered: 0-1,000",
            "Actions Logged: 0-10,000",
            "Trust Score: 9.4 / 10",
            "",
            "AUDIT INFORMATION",
            "-".repeat(50),
            "This document certifies that all School FOMO Block",
            "activities are fully auditable with complete proof tracking.",
            "All contest actions are verified with 7-Layer Proof system.",
          ];
          filename = `School_FOMO_Proof_Report_${proofId || "SCH-7D-B26C"}.pdf`;
          break;

        case "skilllab-proof-pdf":
          title = "SKILLLAB AR/VR BLOCK PROOF REPORT";
          content = [
            "Generated: " + new Date().toLocaleString(),
            "",
            "BLOCK DETAILS",
            "=".repeat(50),
            "",
            "Block Type: SkillLab AR/VR Block Credits",
            "Proof ID: " + (proofId || "SCH-7D-B14C"),
            "Status: Active",
            "",
            "SPONSOR INFORMATION",
            "-".repeat(50),
            "Sponsor Value: ≈ €1.25M",
            "Credits Required: 5,000 EduCreds",
            "Block Type: SKILLLAB AR/VR Block",
            "",
            "SCHOOL PARTICIPATION",
            "-".repeat(50),
            "✓ Immersive SkillLab demo",
            "✓ AR/VR classroom experiences",
            "✓ AR/VR hardware support",
            "✓ AI Proof tracking",
            "✓ Live leaderboard rankings",
            "",
            "PROOF STATUS",
            "-".repeat(50),
            "✓ Proof Status: Locked",
            "✓ Last Proof ID: " + (proofId || "SCH-7D-B14C"),
            "✓ Built-In Escrow & Proof: Active",
            "✓ 7-Layer Proof: Enabled",
            "",
            "FOMO CONTEST SETUP",
            "-".repeat(50),
            "Contest Type: Week-Long Leaderboard FOMO",
            "Payout Escrowed: €1,000",
            "Immersive Upside: High-impact AR/VR lesson",
            "Proof Actions: +75 ProofActions",
            "",
            "METRICS",
            "-".repeat(50),
            "Schools Licensed: 1",
            "Students Covered: 0 - 500",
            "Actions Logged: 0 - 5,000",
            "Trust Score: 9.4 / 10",
            "",
            "AUDIT INFORMATION",
            "-".repeat(50),
            "This document certifies that all SkillLab AR/VR Block",
            "activities are fully auditable with complete proof tracking.",
            "All AR/VR experiences are verified with 7-Layer Proof system.",
          ];
          filename = `SkillLab_ARVR_Proof_Report_${proofId || "SCH-7D-B14C"}.pdf`;
          break;

        case "escrow-blocks-pdf":
          title = "ESCROW & BLOCKS REPORT";
          content = [
            "Generated: " + new Date().toLocaleString(),
            "",
            "SUMMARY",
            "=".repeat(50),
            "",
            "Total Escrow Fund: €940,200",
            "Sponsor Revenue in Progress: €178,500",
            "Active Blocks: 26",
            "",
            "BLOCKS DETAILS",
            "=".repeat(50),
            "",
          ];
          
          filteredBlocks.forEach((block, index) => {
            content.push(`${index + 1}. ${block.name}`);
            content.push(`   Sponsor: ${block.sponsor}`);
            content.push(`   Revenue: €${block.revenue.toLocaleString('en-US')}`);
            content.push(`   Budget Spent: ${block.budgetSpent}%`);
            content.push(`   Budget Total: ${block.budgetTotal}%`);
            content.push(`   Status: ${block.status.charAt(0).toUpperCase() + block.status.slice(1)}`);
            content.push(`   Time Slot: ${block.timeSlot}`);
            content.push("");
          });

          content.push(
            "REPORT INFORMATION",
            "=".repeat(50),
            "",
            "This report contains all escrow blocks and their associated",
            "revenue information. All data is current as of the generation date.",
          );
          filename = `Escrow_Blocks_Report_${new Date().toISOString().split('T')[0]}.pdf`;
          break;
      }

      // Generate PDF
      doc.setFontSize(18);
      doc.setFont("helvetica", "bold");
      doc.text(title, pageWidth / 2, yPosition, { align: "center" });
      yPosition += 15;

      content.forEach((line) => {
        if (line.startsWith("=") || line.startsWith("-")) {
          addText(line, 10, false);
          yPosition += 5;
        } else if (line.trim() === "") {
          yPosition += 5;
        } else {
          const isBold = line.includes(":") && !line.includes("-");
          addText(line, 10, isBold);
        }
      });

      // Footer
      const footerY = doc.internal.pageSize.getHeight() - 20;
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(150, 150, 150);
      doc.text(`© ${new Date().getFullYear()} NeoPay. All rights reserved.`, pageWidth / 2, footerY, { align: "center" });

      // Save PDF
      doc.save(filename);
      toast.success("PDF downloaded", { description: filename });
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download PDF. Please try again.");
    }
  };

  // Background images mapped to tabs using renamed files
  const tabBackgrounds: Record<string, string> = {
    // Tab - Escrow & Blocks
    escrow: "/escrow-backgrounds/tab 1.png",
    // Tab 4.1 - Care Block Credits
    care: "/escrow-backgrounds/tab 1.png",
    // Tab 4.2 - School Year License Credits
    license: "/escrow-backgrounds/tab 2.png",
    // Tab 4.3 - School FOMO Block Credits
    fomo: "/escrow-backgrounds/tab 3.png",
    // Tab 4.4 - SkillLab AR/VR Block Credits
    skilllab: "/escrow-backgrounds/tab 4.png",
    // Tab 4.5 - DroneShow / Media Block Credits
    droneshow: "/escrow-backgrounds/tab 5.png",
    // Tab 4.6 - Collectible FOMO Block Credits
    collectible: "/escrow-backgrounds/tab 6.png",
  };

  return (
    <div className="relative w-full -m-6 lg:-m-8 h-screen overflow-hidden">
      <div className="space-y-6 animate-slide-in relative z-10 pb-8 p-6 lg:p-8">
      {/* Tabs Section */}
      <Tabs value={activeTab} onValueChange={(value) => {
        setActiveTab(value);
        if (!isInitialLoad) {
          const tabNames: Record<string, string> = {
            "escrow": "Escrow & Blocks",
            "care": "Care Block Credits",
            "license": "School Year License Credits",
            "fomo": "School FOMO Block Credits",
            "skilllab": "SkillLab AR/VR Block Credits",
            "droneshow": "DroneShow / Media Block Credits",
            "collectible": "Collectible FOMO Block Credits"
          };
          toast.info(`Switched to ${tabNames[value]}`, { description: "Tab changed successfully" });
        }
      }} className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="escrow">Escrow & Blocks</TabsTrigger>
          <TabsTrigger value="care">Care Block Credits</TabsTrigger>
          <TabsTrigger value="license">School Year License Credits</TabsTrigger>
          <TabsTrigger value="fomo">School FOMO Block Credits</TabsTrigger>
          <TabsTrigger value="skilllab">SkillLab AR/VR Block Credits</TabsTrigger>
          <TabsTrigger value="droneshow">DroneShow / Media Block Credits</TabsTrigger>
          <TabsTrigger value="collectible">Collectible FOMO Block Credits</TabsTrigger>
        </TabsList>

          {/* Background container starts below tabs */}
          <div 
            ref={containerRef}
            className="relative mt-6 -mx-6 lg:-mx-8 px-6 lg:px-8 h-[calc(100vh-10rem)] overflow-y-auto overflow-x-hidden"
            style={{
              backgroundImage: `url('${tabBackgrounds[activeTab]}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundAttachment: 'scroll',
              backgroundBlendMode: 'normal',
              willChange: 'background-image',
              opacity: 1,
            }}
          >
        {/* Tab - Escrow & Blocks */}
            <TabsContent value="escrow" className="mt-0">
              <div className="space-y-6 py-6">
                {/* Header */}
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">Escrow & Blocks</h1>
                    <p className="text-muted-foreground">Manage sponsor revenue blocks and associated funding reserves.</p>
                  </div>
                  <div className="flex gap-3">
                    <Select value={blockStatus} onValueChange={(value) => handleFilterChange("status", value)}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Block status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filterSponsor} onValueChange={(value) => handleFilterChange("sponsor", value)}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="All" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="kfc">KFC</SelectItem>
                        <SelectItem value="coca-cola">Coca Cola</SelectItem>
                        <SelectItem value="neocard">NEOCARD</SelectItem>
                        <SelectItem value="safaricom">Safaricom</SelectItem>
                        <SelectItem value="care2">CARE 2</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button 
                      variant="outline"
                      onClick={() => {
                        const csvRows = [
                          "Block,Sponsor,Revenue (€),Budget Spent (%),Budget Total (%),Status,Time Slot"
                        ];
                        filteredBlocks.forEach(block => {
                          csvRows.push(
                            `"${block.name}","${block.sponsor}",${block.revenue},${block.budgetSpent},${block.budgetTotal},"${block.status}","${block.timeSlot}"`
                          );
                        });
                        const csvContent = csvRows.join("\n");
                        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
                        const link = document.createElement("a");
                        const url = URL.createObjectURL(blob);
                        link.setAttribute("href", url);
                        link.setAttribute("download", `Escrow_Blocks_Export_${new Date().toISOString().split('T')[0]}.csv`);
                        link.style.visibility = "hidden";
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        toast.success("Blocks data exported", { description: `Exported ${filteredBlocks.length} block(s) to CSV` });
                      }}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export CSV
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => downloadPDF("escrow-blocks-pdf")}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export PDF
                    </Button>
                  </div>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-6 md:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardDescription>Total Escrow Fund</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-green-500">€940,200</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardDescription>Sponsor Revenue in Progress</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-foreground">€178,500</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardDescription>Active Blocks</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-foreground">26</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Blocks Table */}
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[300px]">BLOCK</TableHead>
                          <TableHead>SPONSOR</TableHead>
                          <TableHead>REVENUE</TableHead>
                          <TableHead>BUDGET & SPEND</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredBlocks.map((block) => (
                          <TableRow 
                            key={block.id}
                            className="cursor-pointer"
                            onClick={() => handleBlockClick(block.id, block.name)}
                          >
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full ${block.color} flex items-center justify-center text-white font-bold text-sm`}>
                                  {block.id.toUpperCase().slice(0, 3)}
                                </div>
                                <div>
                                  <div className="font-medium">{block.name}</div>
                                  <div className="text-sm text-muted-foreground">({block.timeSlot})</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">{block.sponsor}</div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">€{block.revenue.toLocaleString('en-US')}</div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div className="flex-1">
                                  <Progress value={block.budgetSpent} className="h-2" />
                                </div>
                                <div className="flex gap-2 text-sm font-medium min-w-[80px]">
                                  <span>{block.budgetSpent}%</span>
                                  <span className="text-muted-foreground">{block.budgetTotal}%</span>
                                </div>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

        {/* Tab 4.1 - Care Block Credits */}
            <TabsContent value="care" className="mt-0">
              <div className="space-y-6 py-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Tab 4.1 - Care Block Credits</h1>
                  <p className="text-muted-foreground">Allocate credits to care initiatives.</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Left Column - Primary Care Block */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Primary Care Block Card */}
                    <Card className="border-[#FFD700]/30 shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-2xl flex items-center gap-2">
                            <Heart className="h-6 w-6 text-red-500" />
                            PRIMARY CARE BLOCK
                          </CardTitle>
                          <Badge variant="outline" className="border-[#FFD700] text-[#FFD700]">
                            <Timer className="h-4 w-4 mr-1" />
                            01:46:12
                          </Badge>
                        </div>
                        <CardDescription className="text-lg mt-2">Healthcare Support</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Block Value</p>
                            <p className="text-2xl font-bold text-[#FFD700]">€2,500,000</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Credits Required</p>
                            <p className="text-2xl font-bold">10,000</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Credit Value</p>
                            <p className="text-2xl font-bold">€ 250</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4" />
                          <span>4 Hour Exclusive Window</span>
                          <Badge variant="outline" className="ml-auto">OPEN FOR CLAIM</Badge>
                        </div>

                        <div className="space-y-2 pt-4 border-t border-border">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                            <span>10,000 VoiceSlogans - 1 CareTV Episode.</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                            <span>Full Audit Proof.</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                            <span>10,000 credits x € 250 = € 2.5M.</span>
                          </div>
                        </div>

                        <Button 
                          className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                          onClick={() => toast.success("Exclusive Care Block claimed!", { description: "Block locked for 4 hours. All other sponsors are excluded." })}
                        >
                          CLAIM EXCLUSIVE CARE BLOCK
                        </Button>
                        <p className="text-xs text-center text-muted-foreground">Locks out all other sponsors.</p>

                        <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
                          <span>7 Layer Proof ACTIVE</span>
                          <span>Audit</span>
                          <span>Hash</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Annual License Block */}
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                            <CardTitle>Annual License</CardTitle>
                          </div>
                          <Badge className="bg-success">114,09 UNLOCKED</Badge>
                        </div>
                        <CardDescription>School Year Credits</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-muted-foreground">Unlock Goal: 10,000</p>
                            <p className="text-sm">Status: 1.2M credits x € 2.5M</p>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => toast.info("Annual License is unlocked on claim", { description: "Ready to be claimed" })}
                            >
                              UNLOCKED ON CLAIM
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-success"
                              onClick={() => toast.success("School Block claimed successfully!", { description: "Annual License activated for 12 months" })}
                            >
                              Claim School Block
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* School FOMO Block */}
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>School FOMO Block</CardTitle>
                          <Badge variant="destructive">ONLY 2 LEFT TOMORROW</Badge>
                        </div>
                        <CardDescription>Youth Plus Event</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-muted-foreground">Unlock Goal: 10,000</p>
                            <p className="text-sm">Status: €750K Demo</p>
                          </div>
                          <div className="flex items-center gap-2 text-destructive text-sm">
                            <AlertCircle className="h-4 w-4" />
                            <span>ONLY 2 LEFT TOMORROW!</span>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => toast.info("Proof ID: ABC1234", { description: "Viewing proof details" })}
                            >
                              PROOF ID: ABC1234
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => toast.warning("Block is currently locked", { description: "Wait for unlock window" })}
                            >
                              Locked
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => toast.success("Assigned to FOMO Block", { description: "School FOMO Block assignment complete" })}
                            >
                              Assign to Block
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Recent Unlocks & Proof References */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Recent Unlocks</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Circle className="h-2 w-2 fill-orange-500 text-orange-500" />
                            <span className="text-sm">School FOMO Block - 1,000 Unlocked.</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Circle className="h-2 w-2 fill-orange-500 text-orange-500" />
                            <span className="text-sm">Annual License - 1,000 Unlocked.</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Proof References</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Circle className="h-2 w-2 fill-orange-500 text-orange-500" />
                            <span className="text-sm">School FOMO Block - 1,000 Unlocked.</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Circle className="h-2 w-2 fill-orange-500 text-orange-500" />
                            <span className="text-sm">Annual License - 1,000 Unlocked.</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Right Column - Exclusive Sponsor Slot */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>EXCLUSIVE SPONSOR SLOT</CardTitle>
                        <CardDescription>Industry: Insurance - Bank Health</CardDescription>
                        <CardDescription className="text-xs">Powered by. NeoPay x NeoCare.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-center">
                            <p className="text-2xl font-bold">2,941</p>
                          </div>
                          <div className="text-center">
                            <Eye className="h-5 w-5 mx-auto mb-1" />
                            <p className="text-2xl font-bold">62</p>
                          </div>
                          <div className="text-center">
                            <Users className="h-5 w-5 mx-auto mb-1" />
                            <p className="text-2xl font-bold">903</p>
                          </div>
                        </div>
                        <p className="text-sm text-center">903 Care Moments Logged</p>
                        <Button 
                          className="w-full" 
                          variant="outline"
                          onClick={() => downloadPDF("audit-ready")}
                        >
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          AUDIT READY / GDPR Compliant
                        </Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Proof & Compliance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div 
                          className="flex items-center gap-2 cursor-pointer hover:bg-secondary/30 p-2 rounded"
                          onClick={() => toast.info("Verified: DEF5678", { description: "Viewing verification details" })}
                        >
                          <CheckCircle2 className="h-5 w-5 text-success" />
                          <span className="text-sm">Verified: DEF5678</span>
                        </div>
                        <div 
                          className="flex items-center gap-2 cursor-pointer hover:bg-secondary/30 p-2 rounded"
                          onClick={() => toast.info("Proof ID: ABC1234", { description: "Viewing proof verification details" })}
                        >
                          <CheckCircle2 className="h-5 w-5 text-success" />
                          <span className="text-sm">PROOF ID: ABC1234</span>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => toast.info("Proof ID: ABC1234", { description: "Opening ENSISORE proof verification system" })}
                        >
                          PROOF ID: ABC1234 ENSISORE +
                        </Button>
                        <p className="text-xs text-muted-foreground">Proof includes UID. Time, Location, Sponsor Hash.</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
        </TabsContent>

        {/* Tab 4.2 - School Year License Credits */}
            <TabsContent value="license" className="mt-0">
              <div className="space-y-6 py-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Tab 4.2 - School Year License Credits</h1>
                  <p className="text-muted-foreground">Exclusive 12-month sponsor license for 1 school (up to 1,000 students) - Proof & Reporting included.</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Main Content - Annual School License */}
                  <div className="lg:col-span-2">
                    <Card className="border-[#FFD700]/40 shadow-[0_0_25px_rgba(255,215,0,0.4)]">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge className="bg-[#FFD700] text-black">DEFAULT - MOST CHOSEN</Badge>
                        </div>
                        <CardTitle className="text-2xl flex items-center gap-2 mt-4">
                          <Shield className="h-6 w-6 text-[#FFD700]" />
                          ANNUAL SCHOOL LICENSE | SPONSOR A
                        </CardTitle>
                        <CardDescription className="text-lg mt-2">
                          ≈ € 2.5M sponsor value + 10,000 SchoolCredits™ unlock
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Clock className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm">Duration: 12 months</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Building className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm">Scope: 1 school ~ 1 city</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm">Students: up to 1,000</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm">Credits Required: 10,000 SchoolCredits™</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Lock className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm">Unlock-model: Proof-based</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Lock className="h-5 w-5 text-success" />
                              <span className="text-sm">Escrow: Active</span>
                            </div>
                          </div>
                        </div>

                        {/* Process Flow */}
                        <div className="flex items-center justify-between py-4 border-y border-border">
                          <div className="flex flex-col items-center gap-2">
                            <Unlock className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">Unlock</span>
                          </div>
                          <div className="flex-1 border-t border-border mx-2"></div>
                          <div className="flex flex-col items-center gap-2">
                            <School className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">School Use</span>
                          </div>
                          <div className="flex-1 border-t border-border mx-2"></div>
                          <div className="flex flex-col items-center gap-2">
                            <FileText className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">Proof</span>
                          </div>
                          <div className="flex-1 border-t border-border mx-2"></div>
                          <div className="flex flex-col items-center gap-2">
                            <Monitor className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">Media & Reports</span>
                          </div>
                        </div>

                        <p className="text-sm text-center text-muted-foreground">
                          ≈ 1 year visibility • continuous proof • renewable
                        </p>

                        <Button 
                          className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                          onClick={() => toast.success("Annual License claimed!", { description: "12-month license activated. 10,000 SchoolCredits™ unlocked." })}
                        >
                          CLAIM ANNUAL LICENSE
                        </Button>
                        <p className="text-xs text-center text-muted-foreground">
                          <ExternalLink 
                            className="h-3 w-3 inline mr-1 cursor-pointer" 
                            onClick={(e) => {
                              e.stopPropagation();
                              toast.info("Opening license terms", { description: "License agreement document" });
                            }}
                          />
                          <span 
                            className="cursor-pointer hover:underline"
                            onClick={() => toast.info("Opening license terms", { description: "License agreement document" })}
                          >
                            View License Terms
                          </span>
                        </p>
                      </CardContent>
                    </Card>

                    {/* What's Included & Hardware */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">What's Included</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <FileText className="h-4 w-4" />
                            <span>Attendance & student</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <BarChart3 className="h-4 w-4" />
                            <span>Exam & presence dashboards</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <FileText className="h-4 w-4" />
                            <span>Proof references per action</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <BarChart3 className="h-4 w-4" />
                            <span>Sponsor reporting dashboard</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Hardware (Optional / Demo)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Fingerprint className="h-4 w-4" />
                            <span>Fingerprint check-in</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Mic className="h-4 w-4" />
                            <span>Voice-to-Talk device</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <UserCheck className="h-4 w-4" />
                            <span>Fall / safety alert node</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">Hardware optional - MVP demo mode</p>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Trust & Compliance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-success" />
                          <span className="text-sm">Proof status: Verified</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm">Last Proof ID: SCH-70-4935</span>
                          <ExternalLink 
                            className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" 
                            onClick={() => toast.info("Viewing proof details", { description: "Proof ID: SCH-70-4935" })}
                          />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => downloadPDF("school-license-pdf", "SCH-70-4935")}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            PDF
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => downloadPDF("school-license-csv", "SCH-70-4935")}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            CSV
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toast.info("Opening audit view", { description: "Full audit trail for license verification" })}
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Audit View
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right Sidebar */}
                  <div className="space-y-6">
                    <div className="flex gap-2 justify-end">
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Escrow Enabled
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Layers className="h-3 w-3 mr-1" />
                        + 7 Layer Proof
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Building className="h-3 w-3 mr-1" />
                        Cityfront School Leaders
                      </Badge>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">LIVE METRICS (DEMO)</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Schools licensed</p>
                          <p className="text-2xl font-bold">1</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Students covered</p>
                          <p className="text-2xl font-bold">0 - 1,000</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Actions logged</p>
                          <p className="text-2xl font-bold">0 - 10,000</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Trust Score</p>
                          <p className="text-2xl font-bold">9.4 / 10</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Recent License Activity</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <RefreshCw className="h-3 w-3" />
                          <span>Proof STAFCLLA:</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Proof badge rendering.</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Credit → value mapping</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">(geen extra AI ontwikkeling)</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">AI (MVP)</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <p className="text-sm">~ Status logic: Proof badge rendering</p>
                        <p className="text-sm">~ Credit → value mapping</p>
                        <p className="text-sm flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          (geen extra AI ontwikkeling)
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
        </TabsContent>

        {/* Tab 4.3 - School FOMO Block Credits */}
            <TabsContent value="fomo" className="mt-0">
              <div className="space-y-6 py-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Tab 4.3 - School FOMO Block Credits</h1>
                  <p className="text-muted-foreground">Limited-time FOMO contest block for 1 school • Winner earns a €1,000 payout • Escrow & Proof included.</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* School FOMO Block Card */}
                    <Card className="border-[#FFD700]/30 shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Trophy className="h-8 w-8 text-[#FFD700]" />
                            <div>
                              <CardTitle className="text-2xl">SCHOOL FOMO BLOCK | SPONSOR CONTEST</CardTitle>
                              <CardDescription className="text-lg mt-1">≈ €750K campaign value.</CardDescription>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-destructive text-destructive">
                            <Timer className="h-4 w-4 mr-1" />
                            TIME REMAINING: 3 HOURS 11 MINUTES
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">Unlock Goal: 10,000 ProofCredits goal</span>
                            <span className="text-sm font-bold">78.6% Complete</span>
                          </div>
                          <Progress value={78.6} className="h-3" />
                          <p className="text-sm text-muted-foreground mt-2">7,861 / 10,000 Actions Logged • 78.6% Complete.</p>
                        </div>

                        <div className="space-y-2 pt-4 border-t border-border">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                            <span className="text-sm">FOMO Contest Window: 7K+ actions logged in 4 hours</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                            <span className="text-sm">Verifiable Proof System: 7-Layer Proof • Escrow ACTIVE.</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Unlock className="h-4 w-4" />
                            <span>Unlock</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <School className="h-4 w-4" />
                            <span>School Actions</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="h-4 w-4" />
                            <span>Proof</span>
                          </div>
                        </div>

                        <div className="bg-transparent p-6 rounded-lg text-center border-2 border-[#FFD700]/30">
                          <p className="text-2xl font-bold text-[#FFD700] mb-2">WIN €1,000 CASH PRIZE</p>
                          <Button 
                            className="w-full bg-primary hover:bg-primary/90 text-lg py-6 mt-4"
                            onClick={() => toast.success("School FOMO Block assigned!", { description: "Contest activated. €1,000 prize pool escrowed." })}
                          >
                            ASSIGN SCHOOL FOMO BLOCK
                          </Button>
                          <p className="text-xs text-muted-foreground mt-2">
                            <ExternalLink 
                              className="h-3 w-3 inline mr-1 cursor-pointer" 
                              onClick={(e) => {
                                e.stopPropagation();
                                toast.info("Opening contest terms", { description: "FOMO contest rules and regulations" });
                              }}
                            />
                            <span 
                              className="cursor-pointer hover:underline"
                              onClick={() => toast.info("Opening contest terms", { description: "FOMO contest rules and regulations" })}
                            >
                              View Contest Terms
                            </span>
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Bottom Cards */}
                    <div className="grid gap-4 md:grid-cols-3">
                      {/* Promo Vending Tools */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Promo Vending Tools</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <p className="text-sm font-semibold">Promo Capsules</p>
                            <p className="text-xs text-muted-foreground">Win €100</p>
                            <p className="text-xs text-muted-foreground">7,611 Circases</p>
                          </div>
                          <div className="bg-transparent p-4 rounded-lg text-center">
                            <p className="text-xs mb-2">The Proof is in the Pudding</p>
                            <p className="text-sm font-bold">7617 Capsules</p>
                          </div>
                          <div 
                            className="flex items-center gap-2 text-xs cursor-pointer hover:bg-secondary/30 p-2 rounded"
                            onClick={() => toast.info("Proof ID: SCH-7D-826A", { description: "Viewing promo vending proof details" })}
                          >
                            <FileText className="h-3 w-3" />
                            <span>Proof ID: SCH-7D-826A</span>
                            <ExternalLink className="h-3 w-3 ml-auto" />
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full mt-2"
                            onClick={() => toast.info("Viewing promo capsules", { description: "7,611 capsules available. Win €100 per capsule!" })}
                          >
                            <Gift className="h-4 w-4 mr-2" />
                            View Capsules
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Escrow & Proof Tracking */}
                      <div className="space-y-4">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Escrow & Proof Tracking</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Lock className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm">Proof status: Locked</span>
                            </div>
                            <div 
                              className="flex items-center gap-2 cursor-pointer hover:bg-secondary/30 p-2 rounded"
                              onClick={() => toast.info("Proof ID: SCH-7D-B26C", { description: "Viewing School FOMO proof verification details" })}
                            >
                              <FileText className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm">Last Proof ID: SCH-7D-B26C</span>
                              <ExternalLink className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div className="flex items-center gap-2">
                              <FileText className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm">Compatible Proof ID Log:</span>
                            </div>
                            <div className="flex gap-2 pt-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => downloadPDF("school-fomo-proof-pdf", "SCH-7D-B26C")}
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Proof PDF
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => toast.info("Opening proof verification", { description: "Viewing full proof details for SCH-7D-B26C" })}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View Proof
                              </Button>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">AI (MVP):</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-success" />
                              <span>Status mapping: FOMO timer & triggers, Proof & escrow badges</span>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Campaign Highlights */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Campaign Highlights</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Users className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-semibold">Actions logged: 7.8K Proofikes</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-semibold">Students engaged: 650+</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Headphones className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-semibold">Demoing AR/VR lesson Demo</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Right Sidebar */}
                  <div className="space-y-6">
                    <div className="flex gap-2 justify-end flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Escrow Enabled
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Layers className="h-3 w-3 mr-1" />
                        7 Layer Proof
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Building className="h-3 w-3 mr-1" />
                        Cityfront Sold Co.
                      </Badge>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">LIVE METRICS (DEMO)</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Schools licensed</p>
                          <p className="text-2xl font-bold">1</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Students covered</p>
                          <p className="text-2xl font-bold">0-1,000</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Actions logged</p>
                          <p className="text-2xl font-bold">0-10,000</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Trust Score</p>
                          <p className="text-2xl font-bold">9.4 / 10</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Recent Contest Activity</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>FOMO campaign</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>FOMO timer & triggers</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>(geen extra AI ontwikkeling)</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Contest Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Live Status: Active</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>FOMO Timer & triggers</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Proof & escrow badges</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>(geen extra AI ontwikkeling)</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
        </TabsContent>

        {/* Tab 4.4 - SkillLab AR/VR Block Credits */}
            <TabsContent value="skilllab" className="mt-0">
              <div className="space-y-6 py-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Tab 4.4 - SkillLab AR/VR Block Credits</h1>
                  <p className="text-muted-foreground">Immerse students with real-world AR/VR education programs: FOMO-friendly contest - Escrow & Proof included.</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* SkillLab AR/VR Block Card */}
                    <Card className="border-[#FFD700]/30 shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">SKILLLAB AR/VR Block</Badge>
                          <Badge variant="outline">SPONSOR A</Badge>
                        </div>
                        <CardTitle className="text-2xl">SKILLLAB AR/VR BLOCK</CardTitle>
                        <CardDescription className="text-lg mt-2">
                          ≈ €1,25M sponsor value - 5,000 EduCreds unlock.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* School Participation */}
                        <div>
                          <h3 className="text-lg font-semibold mb-3">School Participation:</h3>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm">Immersive SkillLab demo</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm">AR/VR classroom experiences</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm">AR/VR hardware support</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm">AI Proof tracking</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm">Live leaderboard rankings</span>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 flex-wrap">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toast.success("AR/VR Lesson started", { description: "Immersive lesson session initiated" })}
                          >
                            <PlayCircle className="h-4 w-4 mr-2" />
                            Start AR/VR Lesson
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toast.info("Opening leaderboard", { description: "Viewing live rankings and scores" })}
                          >
                            <Trophy className="h-4 w-4 mr-2" />
                            Leaderboard
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toast.info("Opening FOMO contest", { description: "Week-long leaderboard contest details" })}
                          >
                            <Flag className="h-4 w-4 mr-2" />
                            FOMO Contest
                          </Button>
                        </div>

                        <Button 
                          className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                          onClick={() => toast.success("AR/VR Block activated!", { description: "SkillLab block active. €1.25M sponsor value unlocked." })}
                        >
                          ACTIVATE AR/VR BLOCK
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => toast.info("Viewing block details", { description: "Full block specifications and requirements" })}
                        >
                          View Block Details
                        </Button>

                        {/* Bottom Section */}
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Mountain className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm font-semibold">Immersive Upside</span>
                            </div>
                            <p className="text-xs text-muted-foreground">High-impact AR/VR lesson</p>
                            <div className="flex items-center gap-2 mt-2">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">+75 ProofActions</span>
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Lock className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm font-semibold">Built-In Escrow & Proof</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Proof status: Locked</p>
                            <div 
                              className="flex items-center gap-2 mt-2 cursor-pointer hover:bg-secondary/30 p-2 rounded"
                              onClick={() => toast.info("Proof ID: SCH-7D-B14C", { description: "Viewing SkillLab AR/VR proof verification details" })}
                            >
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">Last Proof ID: SCH-7D-B14C</span>
                              <ExternalLink className="h-4 w-4 text-muted-foreground" />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Globe className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm font-semibold">FOMO Contest Setup</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Week-Long Leaderboard FOMO</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Package className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">€1,000 payout escrowed</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-border">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                            <span className="text-sm">AI (MVP): Status mapping; AR/VR proof logic; FOMO contest API hooks</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right Sidebar */}
                  <div className="space-y-6">
                    <div className="flex gap-2 justify-end flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Escrow Enabled
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <RefreshCw className="h-3 w-3 mr-1" />
                        7 Layer Proof
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Building className="h-3 w-3 mr-1" />
                        Cityfront 500
                      </Badge>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">LIVE METRICS (DEMO)</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Schools licensed</p>
                          <p className="text-2xl font-bold">1</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Students covered</p>
                          <p className="text-2xl font-bold">0 - 500</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Actions logged</p>
                          <p className="text-2xl font-bold">0 - 5,000</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Trust Score</p>
                          <p className="text-2xl font-bold">9.4 / 10</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Recent Block Activity</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <RefreshCw className="h-3 w-3" />
                          <span>SkillLab demo activated</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>FOMO proof logic.</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">(geen extra AI ontwikkeling)</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Proof & Verification</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div 
                          className="flex items-center gap-2 cursor-pointer hover:bg-secondary/30 p-2 rounded"
                          onClick={() => toast.info("Proof ID: SCH-7D-B14C", { description: "Viewing SkillLab AR/VR proof verification details" })}
                        >
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm">Last Proof ID: SCH-7D-B14C</span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => downloadPDF("skilllab-proof-pdf", "SCH-7D-B14C")}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Proof PDF
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toast.info("Opening proof verification", { description: "Viewing full proof details for SCH-7D-B14C" })}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Proof
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Campaign Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Live Status: Active</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Foof Traffic: 400+ today</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>AR/VR Proofs: 360+ demos logged</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Trust 472+%</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
        </TabsContent>

        {/* Tab 4.5 - DroneShow / Media Block Credits */}
            <TabsContent value="droneshow" className="mt-0">
              <div className="space-y-6 py-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Tab 4.5 - DroneShow / Media Block Credits</h1>
                  <p className="text-muted-foreground">Take over the sky with drone-powered entertainment - FOMO-friendly event: Escrow & Proof included.</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* DroneShow / Media Block Card */}
                    <Card className="border-[#FFD700]/30 shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                      <CardHeader>
                        <CardTitle className="text-2xl">DRONESHOW / MEDIA BLOCK | SPONSOR A</CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          <Plane className="h-6 w-6 text-[#FFD700]" />
                          <CardDescription className="text-lg">DRONESHOW / MEDIA BLOCK</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <p className="text-sm">≈ €750K sponsor value - 4-hour FOMO window</p>
                          <p className="text-sm">1 selected city • 1 chosen event</p>
                          <p className="text-sm">600+ students on site • priority FOMO time slot</p>
                        </div>

                        {/* Workflow */}
                        <div className="flex items-center justify-between py-4 border-y border-border">
                          <div className="flex flex-col items-center gap-2">
                            <Unlock className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">UNLOCK</span>
                          </div>
                          <div className="flex-1 border-t border-border mx-2"></div>
                          <div className="flex flex-col items-center gap-2">
                            <Target className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">ACTIONS</span>
                          </div>
                          <div className="flex-1 border-t border-border mx-2"></div>
                          <div className="flex flex-col items-center gap-2">
                            <FileText className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">PROOF</span>
                          </div>
                          <div className="flex-1 border-t border-border mx-2"></div>
                          <div className="flex flex-col items-center gap-2">
                            <Video className="h-6 w-6 text-[#FFD700]" />
                            <span className="text-xs">PAYOUT / MEDIA</span>
                          </div>
                        </div>

                        <Button 
                          className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                          onClick={() => toast.success("DroneShow Block assigned!", { description: "Media block activated. €750K sponsor value. FOMO window open." })}
                        >
                          ASSIGN TO BLOCK
                        </Button>

                        {/* Bottom Panels */}
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Plane className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm font-semibold">EXECUTION IMPACT</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Explosive Drone Show</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Video className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">Live Media Moment</span>
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm font-semibold">ESCROW & PROOF TRACKING</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Proof status: Locked</p>
                            <div className="flex items-center gap-2 mt-2">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">Last Proof ID: SCH-7D-G27A</span>
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle2 className="h-5 w-5 text-success" />
                              <span className="text-sm font-semibold">EVENT SET-UP</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Safety Checks Passed</p>
                            <div 
                              className="flex items-center gap-2 mt-2 cursor-pointer hover:bg-secondary/30 p-2 rounded"
                              onClick={() => toast.info("FAA ID: FAA-62913-CK", { description: "Viewing FAA safety certification details" })}
                            >
                              <Shield className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">Last FAA ID: FAA-62913-CK</span>
                              <ExternalLink className="h-4 w-4 text-muted-foreground" />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right Sidebar */}
                  <div className="space-y-6">
                    <div className="flex gap-2 justify-end flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Escrow Enabled
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Layers className="h-3 w-3 mr-1" />
                        7 Layer Proof
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Award className="h-3 w-3 mr-1" />
                        Transparent Gold Standard
                      </Badge>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">LIVE METRICS (DEMO)</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Schools licensed</p>
                          <p className="text-2xl font-bold">1</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Students covered</p>
                          <p className="text-2xl font-bold">600+ on site</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Actions logged</p>
                          <p className="text-2xl font-bold">6,000+ ignitions</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Trust Score</p>
                          <p className="text-2xl font-bold">9.4/10</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">PROOF STATUS</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Lock className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm font-semibold">Locked</span>
                        </div>
                        <div 
                          className="flex items-center gap-2 cursor-pointer hover:bg-secondary/30 p-2 rounded"
                          onClick={() => toast.info("Proof ID: SCH-7D-G27A", { description: "Viewing DroneShow proof verification details" })}
                        >
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm">Last Proof ID: SCH-7D-G27A</span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => downloadPDF("droneshow-proof-pdf", "SCH-7D-G27A")}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Proof PDF
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toast.info("Opening proof verification", { description: "Viewing full proof details for SCH-7D-G27A" })}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Proof
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">RECENT MEDIA ACTIVITY</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>Live Status: Active</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>7-Layer Proof: Verifiable</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>FOMO ignition Rate: 85+%</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>(geen extra AI ontwikkeling)</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
        </TabsContent>

        {/* Tab 4.6 - Collectible FOMO Block Credits */}
            <TabsContent value="collectible" className="mt-0">
              <div className="space-y-6 py-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Tab 4.6 - Collectible FOMO Block Credits</h1>
                  <p className="text-muted-foreground">Limited edition collectibles contest · Escrow & Proofs included · Tab</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Progress and Status Section */}
                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Progress Circle */}
                      <Card className="border-[#FFD700]/30 shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                        <CardContent className="pt-6">
                          <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="relative w-48 h-48">
                              <svg className="w-48 h-48 transform -rotate-90">
                                <circle
                                  cx="96"
                                  cy="96"
                                  r="88"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="8"
                                  className="text-[#FFD700]/20"
                                />
                                <circle
                                  cx="96"
                                  cy="96"
                                  r="88"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="8"
                                  strokeDasharray={`${2 * Math.PI * 88 * 0.87} ${2 * Math.PI * 88}`}
                                  className="text-[#FFD700]"
                                  strokeLinecap="round"
                                />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-4xl font-bold text-[#FFD700]">Locked</span>
                              </div>
                            </div>
                            <div className="text-center space-y-2">
                              <p className="text-lg font-semibold">Mystery Collectible Slab - Locked</p>
                              <p className="text-sm text-muted-foreground">8,743 / 10,000 Unlocked</p>
                              <p className="text-xs text-muted-foreground">Unlock window closes in 11m 12m</p>
                              <div className="flex items-center justify-center gap-2 mt-2">
                                <Star className="h-4 w-4 text-[#FFD700]" />
                                <span className="text-sm text-[#FFD700]">Legendary collectible unlock in progress</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Status Text */}
                      <Card>
                        <CardContent className="pt-6">
                          <div className="space-y-4">
                            <div>
                              <p className="text-lg font-semibold mb-2">Mystery Collectible Slab - Locked</p>
                              <p className="text-2xl font-bold text-[#FFD700]">8,743 / 10,000 Unlocked</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Unlock window closes in</p>
                              <p className="text-lg font-semibold">11m 12m</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Star className="h-5 w-5 text-[#FFD700]" />
                              <span className="text-sm font-semibold">Legendary collectible unlock in progress</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Unlocks Next Collectible Reward */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Unlocks Next Collectible Reward</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                          {/* Bronze Collectible */}
                          <Card 
                            className="bg-transparent border-border cursor-pointer hover:border-[#FFD700]/50 hover:shadow-[0_0_10px_rgba(255,215,0,0.2)] transition-all"
                            onClick={() => toast.info("Bronze Collectible Tier C", { description: "Bronze Collectible Slab - Locked. Unlock at 2,500 actions." })}
                          >
                            <CardContent className="pt-6">
                              <div className="space-y-2 text-center">
                                <div className="w-full h-32 bg-gradient-to-br from-amber-900 to-amber-700 rounded-lg mb-2 flex items-center justify-center">
                                  <div className="w-16 h-16 bg-amber-600/50 rounded-full"></div>
                                </div>
                                <p className="text-sm font-semibold">Bronze Collectible Tier C</p>
                                <p className="text-xs text-muted-foreground">Bronze Collectible Slab - Locked</p>
                                <p className="text-xs text-muted-foreground">Unlock: 2,500 actions</p>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Silver Collectible */}
                          <Card 
                            className="bg-transparent border-border cursor-pointer hover:border-[#FFD700]/50 hover:shadow-[0_0_10px_rgba(255,215,0,0.2)] transition-all"
                            onClick={() => toast.info("Silver Collectible Tier B", { description: "Silver Collectible Slab - Locked. Unlock at 5,000 actions." })}
                          >
                            <CardContent className="pt-6">
                              <div className="space-y-2 text-center">
                                <div className="w-full h-32 bg-gradient-to-br from-gray-600 to-gray-400 rounded-lg mb-2 flex items-center justify-center">
                                  <div className="w-16 h-16 bg-gray-500/50 rounded-full"></div>
                                </div>
                                <p className="text-sm font-semibold">Silver Collectible Tier B</p>
                                <p className="text-xs text-muted-foreground">Silver Collectible Slab - Locked</p>
                                <p className="text-xs text-muted-foreground">Unlock: 5,000 actions</p>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Legendary Collectible */}
                          <Card 
                            className="bg-transparent border-[#FFD700]/50 shadow-[0_0_15px_rgba(255,215,0,0.3)] cursor-pointer hover:shadow-[0_0_25px_rgba(255,215,0,0.5)] transition-all"
                            onClick={() => toast.info("Legendary Collectible Slab", { description: "Unlock at 10,000 actions. Currently at 8,743/10,000." })}
                          >
                            <CardContent className="pt-6">
                              <div className="space-y-2 text-center">
                                <div className="w-full h-32 bg-gradient-to-br from-yellow-900 to-yellow-600 rounded-lg mb-2 flex items-center justify-center">
                                  <div className="w-20 h-20 bg-[#FFD700]/70 rounded-full shadow-[0_0_20px_rgba(255,215,0,0.5)]"></div>
                                </div>
                                <p className="text-sm font-semibold flex items-center justify-center gap-1">
                                  <Star className="h-4 w-4 text-[#FFD700]" />
                                  Legendary Collectible Slab
                                </p>
                                <p className="text-xs text-muted-foreground">Legendary Collectible Slab - Hidden</p>
                                <p className="text-xs text-[#FFD700] font-semibold">8,743/10,000 Unlocked</p>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                        <Button 
                          className="w-full bg-primary hover:bg-primary/90 text-lg py-6 mt-4"
                          onClick={() => toast.success("Collectible FOMO Block activated!", { description: "Block active. 8,743/10,000 actions logged." })}
                        >
                          ACTIVATE COLLECTIBLE FOMO BLOCK
                        </Button>
                        <p className="text-xs text-center text-muted-foreground">
                          <ExternalLink 
                            className="h-3 w-3 inline mr-1 cursor-pointer" 
                            onClick={(e) => {
                              e.stopPropagation();
                              toast.info("Opening collectible terms", { description: "FOMO collectible contest rules and regulations" });
                            }}
                          />
                          <span 
                            className="cursor-pointer hover:underline"
                            onClick={() => toast.info("Opening collectible terms", { description: "FOMO collectible contest rules and regulations" })}
                          >
                            View Collectible Terms
                          </span>
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right Sidebar */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">FOMO Activity</CardTitle>
                          <div className="h-4 w-4 rounded-full bg-muted-foreground/20"></div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Zap className="h-5 w-5 text-[#FFD700]" />
                          <div>
                            <p className="text-sm font-semibold">Participants active</p>
                            <p className="text-2xl font-bold">312</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Circle className="h-5 w-5 text-[#FFD700]" />
                          <div>
                            <p className="text-sm font-semibold">Reveals completed</p>
                            <p className="text-2xl font-bold">48</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-success" />
                          <div>
                            <p className="text-sm font-semibold">Audit actions logged</p>
                            <p className="text-2xl font-bold">1,204</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">Reveal Status</CardTitle>
                          <div className="h-4 w-4 rounded-full bg-muted-foreground/20"></div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-success" />
                          <span className="text-sm font-semibold">Current Reveal Stage</span>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Reveal Stage</p>
                          <p className="text-2xl font-bold">3 / 6</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Completion</p>
                          <p className="text-2xl font-bold">50%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Anti-Fraud Confidence</p>
                          <p className="text-lg font-semibold text-success">High</p>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-border">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Last Block ID: FOMOB-0936</span>
                          <ExternalLink 
                            className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" 
                            onClick={() => toast.info("Viewing block details", { description: "Block ID: FOMOB-0936" })}
                          />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => downloadPDF("collectible-fomo-pdf", undefined, "FOMOB-0936")}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            PDF
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => downloadPDF("collectible-fomo-csv", undefined, "FOMOB-0936")}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            CSV
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
        </TabsContent>
          </div>
      </Tabs>
      </div>
    </div>
  );
}
