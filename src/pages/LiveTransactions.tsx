import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { DataTable } from "@/components/dashboard/DataTable";
import { Search, ChevronDown, ChevronRight, ChevronLeft, CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

type Transaction = {
  uid: string;
  time: string;
  method: string;
  methodIcon: string;
  channel: string;
  amount: string;
  status: "success" | "pending";
  date: Date;
};

const allTransactions: Transaction[] = [
  { uid: "821", time: "12:03", method: "Voice L4", methodIcon: "⏱", channel: "Airport", amount: "€12,50", status: "success" as const, date: new Date(2024, 0, 15, 12, 3) },
  { uid: "460", time: "11:39", method: "Scan L2", methodIcon: "ⓘ", channel: "NeoCare", amount: "€2,50", status: "success" as const, date: new Date(2024, 0, 15, 11, 39) },
  { uid: "488", time: "10:14", method: "Care2Pay", methodIcon: "⊕", channel: "Vending", amount: "€0,50", status: "success" as const, date: new Date(2024, 0, 15, 10, 14) },
  { uid: "263", time: "10:20", method: "Care2ay", methodIcon: "🔊", channel: "Bus Station", amount: "€2,00", status: "success" as const, date: new Date(2024, 0, 15, 10, 20) },
  { uid: "263", time: "10:00", method: "Loan Des...", methodIcon: "✓", channel: "Vending", amount: "€1,00", status: "success" as const, date: new Date(2024, 0, 15, 10, 0) },
  { uid: "603", time: "09:34", method: "Loan Repayment", methodIcon: "⬇", channel: "Airport", amount: "€2,00", status: "success" as const, date: new Date(2024, 0, 14, 9, 34) },
  { uid: "790", time: "05:56", method: "Eye2Pay", methodIcon: "👁", channel: "NeoCard", amount: "€5,00", status: "success" as const, date: new Date(2024, 0, 14, 5, 56) },
  { uid: "808", time: "05:34", method: "FingerPay", methodIcon: "$", channel: "NeoCard", amount: "€0,40", status: "success" as const, date: new Date(2024, 0, 14, 5, 34) },
  { uid: "258", time: "03:20", method: "QRCode", methodIcon: "S", channel: "Aer Cart", amount: "€2,50", status: "success" as const, date: new Date(2024, 0, 13, 3, 20) },
  { uid: "335", time: "02:28", method: "Payout", methodIcon: "?", channel: "NeoCard", amount: "€10,00", status: "pending" as const, date: new Date(2024, 0, 13, 2, 28) },
];

const columns = [
  { key: "uid", label: "UID" },
  { key: "time", label: "TIME" },
  { 
    key: "method", 
    label: "METHOD",
    render: (item: Transaction) => (
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">{item.methodIcon}</span>
        <span>{item.method}</span>
      </div>
    )
  },
  { key: "channel", label: "CHANNEL" },
  { key: "amount", label: "AMOUNT", className: "text-right" },
  { 
    key: "status", 
    label: "STATUS",
    render: (item: Transaction) => (
      <StatusBadge 
        status={item.status} 
        label={item.status === "success" ? "Success" : "Pending"} 
      />
    )
  },
];

export default function LiveTransactions() {
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [selectedMethod, setSelectedMethod] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Extract unique locations and methods
  const locations = useMemo(() => {
    const unique = Array.from(new Set(allTransactions.map(t => t.channel)));
    return unique.sort();
  }, []);

  const methods = useMemo(() => {
    const unique = Array.from(new Set(allTransactions.map(t => t.method)));
    return unique.sort();
  }, []);

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return allTransactions.filter(transaction => {
      // Date range filter
      if (dateRange.from || dateRange.to) {
        const transactionDate = new Date(transaction.date);
        transactionDate.setHours(0, 0, 0, 0);
        
        if (dateRange.from) {
          const fromDate = new Date(dateRange.from);
          fromDate.setHours(0, 0, 0, 0);
          if (transactionDate < fromDate) return false;
        }
        
        if (dateRange.to) {
          const toDate = new Date(dateRange.to);
          toDate.setHours(23, 59, 59, 999);
          if (transactionDate > toDate) return false;
        }
      }

      // Location filter
      if (selectedLocation !== "all" && transaction.channel !== selectedLocation) {
        return false;
      }

      // Method filter
      if (selectedMethod !== "all" && transaction.method !== selectedMethod) {
        return false;
      }

      // Search filter
      if (searchQuery && !transaction.uid.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [dateRange, selectedLocation, selectedMethod, searchQuery]);

  const formatDateRange = () => {
    if (dateRange.from && dateRange.to) {
      return `${format(dateRange.from, "MMM d")} - ${format(dateRange.to, "MMM d")}`;
    }
    if (dateRange.from) {
      return `From ${format(dateRange.from, "MMM d")}`;
    }
    if (dateRange.to) {
      return `Until ${format(dateRange.to, "MMM d")}`;
    }
    return "Date Range";
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Live Transactions</h1>
          <p className="text-muted-foreground">Real-time feed of recent user transaction events.</p>
        </div>
        <div className="text-sm text-muted-foreground">NeoPay</div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-[200px] justify-start text-left font-normal",
                !dateRange.from && !dateRange.to && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {formatDateRange()}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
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

        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {locations.map((location) => (
              <SelectItem key={location} value={location}>
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedMethod} onValueChange={setSelectedMethod}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            {methods.map((method) => (
              <SelectItem key={method} value={method}>
                {method}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by UID"
            className="pl-10 bg-secondary border-border"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <DataTable columns={columns} data={filteredTransactions} />
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-4">
        <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm text-muted-foreground">
          1-{Math.min(10, filteredTransactions.length)} of {filteredTransactions.length}
        </span>
        <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
