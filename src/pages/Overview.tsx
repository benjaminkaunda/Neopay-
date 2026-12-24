import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { StatCard } from "@/components/dashboard/StatCard";
import { TrendingUp, ArrowRight, Circle, RefreshCw, Search, Calendar } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { toast } from "sonner";

type RevenueData = {
  month: string;
  value: number;
  date: string;
};

type Activity = {
  id: string;
  icon: "payout" | "mining" | "revenue" | "request" | "block";
  text: string;
  time: string | null;
  amount: string | null;
  date: string;
  method?: string;
};

const allRevenueData: RevenueData[] = [
  { month: "Jan", value: 1200000, date: "2024-01-01" },
  { month: "Feb", value: 1350000, date: "2024-02-01" },
  { month: "Mar", value: 1280000, date: "2024-03-01" },
  { month: "Apr", value: 1520000, date: "2024-04-01" },
  { month: "May", value: 1680000, date: "2024-05-01" },
  { month: "Jun", value: 1750000, date: "2024-06-01" },
  { month: "Jul", value: 1920000, date: "2024-07-01" },
  { month: "Aug", value: 2100000, date: "2024-08-01" },
  { month: "Sep", value: 2350000, date: "2024-09-01" },
  { month: "Oct", value: 2680000, date: "2024-10-01" },
  { month: "Nov", value: 3100000, date: "2024-11-01" },
  { month: "Dec", value: 3579200, date: "2024-12-01" },
];

const allPaymentMethodData = [
  { name: "Vaice2Pay", value: 35, color: "hsl(210, 100%, 60%)" },
  { name: "Scan2Pay", value: 28.2, color: "hsl(280, 70%, 60%)" },
  { name: "Care2Pay", value: 23.6, color: "hsl(170, 80%, 45%)" },
  { name: "Eye2Pay", value: 13.2, color: "hsl(35, 90%, 55%)" },
];

const allRecentActivity: Activity[] = [
  { id: "1", icon: "payout", text: "User payout processed", time: "15:26", amount: null, date: "2024-12-15", method: "M-Pesa" },
  { id: "2", icon: "mining", text: "Human Mining event", time: "14:58", amount: null, date: "2024-12-15" },
  { id: "3", icon: "revenue", text: "Revenue from Block C-102", time: null, amount: "€85.00", date: "2024-12-15" },
  { id: "4", icon: "request", text: "Reyout request submitted", time: "12:25", amount: null, date: "2024-12-15", method: "NeoCard" },
  { id: "5", icon: "block", text: "Revenue from Block C-101", time: null, amount: "1200.00", date: "2024-12-14" },
];

const allActivityLog: Activity[] = [
  { id: "8", time: "15:26", text: "User payout processed", amount: "€120.00", date: "2024-12-15", icon: "payout" },
  { id: "9", time: "14:38", text: "Human Mining event", amount: null, date: "2024-12-15", icon: "mining" },
  { id: "10", time: "13:22", text: "Payout request submited", amount: "9.85.00", date: "2024-12-15", icon: "request" },
];

export default function Overview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [methodFilter, setMethodFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Determine active nav item based on current location
  const getActiveNav = () => {
    if (location.pathname === "/") return "overview";
    if (location.pathname === "/transactions") return "transactions";
    if (location.pathname === "/payouts") return "payouts";
    if (location.pathname === "/analytics") return "analytics";
    return "overview";
  };

  const activeNav = getActiveNav();

  // Filter revenue data
  const revenueData = useMemo(() => {
    if (!dateRange.from && !dateRange.to) {
      return allRevenueData;
    }
    return allRevenueData.filter(data => {
      const dataDate = new Date(data.date);
      if (dateRange.from && dataDate < dateRange.from) return false;
      if (dateRange.to && dataDate > dateRange.to) return false;
      return true;
    });
  }, [dateRange]);

  // Filter payment methods
  const paymentMethodData = useMemo(() => {
    return allPaymentMethodData;
  }, []);

  // Filter recent activity - show first 5 by default
  const recentActivity = useMemo(() => {
    let filtered = [...allRecentActivity];
    
    if (methodFilter !== "all") {
      filtered = filtered.filter(activity => activity.method === methodFilter);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(activity => 
        activity.text.toLowerCase().includes(query) ||
        (activity.amount && activity.amount.toLowerCase().includes(query))
      );
    }
    
    return filtered.slice(0, 5);
  }, [methodFilter, searchQuery]);

  // Filter activity log
  const activityLog = useMemo(() => {
    let filtered = [...allActivityLog];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(activity => 
        activity.text.toLowerCase().includes(query) ||
        (activity.amount && activity.amount.toLowerCase().includes(query))
      );
    }
    
    return filtered;
  }, [searchQuery]);

  // Calculate stats
  const totalRevenue = useMemo(() => {
    return revenueData.reduce((sum, data) => sum + data.value, 0);
  }, [revenueData]);

  const userGrowth = 82450;
  const userGrowthPercent = 10.4;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
    toast.success("Data refreshed successfully");
  };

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
    return "All Time";
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-foreground">NeoPay</h1>
        <nav className="flex gap-6">
          <span 
            className={`cursor-pointer transition-all ${
              activeNav === "overview" 
                ? "text-[#FFD700] gold-neon-text gold-neon-glow px-3 py-1 rounded-md shadow-[0_0_15px_rgba(255,215,0,0.5),0_0_30px_rgba(255,215,0,0.3)]" 
                : "text-muted-foreground hover:text-foreground hover:text-[#FFD700]/70"
            }`}
            onClick={() => navigate("/")}
          >
            Overview
          </span>
          <span 
            className={`cursor-pointer transition-all ${
              activeNav === "transactions" 
                ? "text-[#FFD700] gold-neon-text gold-neon-glow px-3 py-1 rounded-md" 
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => navigate("/transactions")}
          >
            Transactions
          </span>
          <span 
            className={`cursor-pointer transition-all ${
              activeNav === "payouts" 
                ? "text-[#FFD700] gold-neon-text gold-neon-glow px-3 py-1 rounded-md" 
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => navigate("/payouts")}
          >
            Payouts
          </span>
          <span 
            className={`cursor-pointer transition-all ${
              activeNav === "analytics" 
                ? "text-[#FFD700] gold-neon-text gold-neon-glow px-3 py-1 rounded-md" 
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => navigate("/analytics")}
          >
            Analytics
          </span>
        </nav>
        <div className="flex items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[180px] justify-start text-left font-normal bg-secondary border-border">
                <Calendar className="mr-2 h-4 w-4" />
                {formatDateRange()}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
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
          <Button
            variant="outline"
            size="icon"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="bg-secondary border-border"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Top Row - Revenue & Chart */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column - Stats */}
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="text-4xl font-bold text-foreground mt-1">
              €{totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">User Growth</p>
            <div className="flex items-end justify-between mt-1">
              <p className="text-4xl font-bold text-foreground">{userGrowth.toLocaleString("en-US")}</p>
              <span className="text-success text-lg font-medium">+{userGrowthPercent}%</span>
            </div>
          </div>
        </div>

        {/* Right Column - Revenue Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Over Time</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} 
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`€${(value / 1000000).toFixed(2)}M`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row - Payment Methods & Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Payment Method Distribution */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Payment Method Distribution</h3>
          <div className="flex items-center gap-8">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {paymentMethodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {paymentMethodData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                  <span className="text-sm text-foreground font-medium ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${
                    item.icon === 'payout' ? 'bg-muted-foreground' :
                    item.icon === 'mining' ? 'border border-muted-foreground' :
                    item.icon === 'revenue' ? 'bg-success' :
                    item.icon === 'request' ? 'bg-accent' :
                    'bg-destructive'
                  }`} />
                  <span className="text-sm text-foreground">{item.text}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {item.time || item.amount}
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-border space-y-2">
            {activityLog.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground">{item.time}</span>
                  <span className="text-foreground">{item.text}</span>
                </div>
                {item.amount && <span className="text-foreground">{item.amount}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
