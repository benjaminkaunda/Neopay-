import { useState } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";

const loanChartData = [
  { period: "6", issued: 15000, repayments: 8000 },
  { period: "7", issued: 22000, repayments: 12000 },
  { period: "8", issued: 35000, repayments: 18000 },
  { period: "9", issued: 42000, repayments: 25000 },
  { period: "10", issued: 48000, repayments: 32000 },
  { period: "11", issued: 55000, repayments: 38000 },
  { period: "12", issued: 65000, repayments: 42000 },
];

const loanIssuance = [
  { loan: "U816", amount: "45,000" },
  { loan: "U571", amount: "€220" },
  { loan: "U140", amount: "€125" },
  { loan: "U997", amount: "€100" },
  { loan: "U925", amount: "€200" },
];

const collections = [
  { user: "U816", amount: "€200", dueDate: "24/04/2024", status: null },
  { user: "U571", amount: "€200", dueDate: "24/04/2024", status: null },
  { user: "U140", amount: "€120", dueDate: "24/04/2024", status: null },
  { user: "U997", amount: "Delinquent", dueDate: "30/04/2024", status: "error" as const },
  { user: "U925", amount: "Partial", dueDate: "30/04/2024", status: "warning" as const },
  { user: "U925", amount: "Paid", dueDate: "30/04/2024", status: "success" as const },
];

const repayments = [
  { user: "U816", amount: "€200", date: "24/04/2024", method: "M-Pesa", status: "success" as const },
  { user: "U571", amount: "€150", date: "23/04/2024", method: "NeoCard", status: "success" as const },
  { user: "U140", amount: "€120", date: "22/04/2024", method: "Bank Transfer", status: "success" as const },
  { user: "U997", amount: "€100", date: "21/04/2024", method: "M-Pesa", status: "success" as const },
  { user: "U925", amount: "€200", date: "20/04/2024", method: "NeoCard", status: "success" as const },
];

export default function LoansCredit() {
  const [dateRange, setDateRange] = useState("last-7-days");
  const [loanType, setLoanType] = useState("microloans");
  const [city, setCity] = useState("all");

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Loans & Incasso</h1>
          <p className="text-muted-foreground mt-1">Overview of loan issuance, repayment status, and collections activities.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[160px] bg-secondary border-border">
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-90-days">Last 90 days</SelectItem>
              <SelectItem value="all-time">All time</SelectItem>
            </SelectContent>
          </Select>

          <Select value={loanType} onValueChange={setLoanType}>
            <SelectTrigger className="w-[160px] bg-secondary border-border">
              <SelectValue placeholder="Loan Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="microloans">MicroLoans</SelectItem>
              <SelectItem value="business">Business Loans</SelectItem>
              <SelectItem value="personal">Personal Loans</SelectItem>
              <SelectItem value="all">All Types</SelectItem>
            </SelectContent>
          </Select>

          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="w-[140px] bg-secondary border-border">
              <SelectValue placeholder="City" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="nairobi">Nairobi</SelectItem>
              <SelectItem value="mombasa">Mombasa</SelectItem>
              <SelectItem value="kisumu">Kisumu</SelectItem>
              <SelectItem value="nakuru">Nakuru</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Active Loans</p>
          <p className="text-3xl font-bold text-foreground mt-1">8,620</p>
          <p className="text-xs text-success mt-1">+ 89 vs. last 7 days</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Loan Defaults</p>
          <p className="text-3xl font-bold text-foreground mt-1">524</p>
          <p className="text-xs text-destructive mt-1">+21 vs. last 7 days</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total Issued</p>
          <p className="text-3xl font-bold text-primary mt-1">€279,000</p>
          <p className="text-xs text-success mt-1">+44%</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Collected YTD</p>
          <p className="text-3xl font-bold text-foreground mt-1">€755,300</p>
          <p className="text-xs text-success mt-1">+€39M year over year</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Loans vs Repayments Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Loans vs. Repayments</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={loanChartData}>
                <XAxis 
                  dataKey="period" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                  tickFormatter={(value) => `€${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`€${value.toLocaleString()}`, '']}
                />
                <Line 
                  type="monotone" 
                  dataKey="issued" 
                  stroke="hsl(var(--foreground))" 
                  strokeWidth={2}
                  dot={false}
                  name="Issued Loans"
                />
                <Line 
                  type="monotone" 
                  dataKey="repayments" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={false}
                  name="Repayments"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-6">
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-4 bg-foreground" />
              <span className="text-sm text-muted-foreground">Issued Loans</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-4 bg-primary" />
              <span className="text-sm text-muted-foreground">Repayments</span>
            </div>
          </div>
        </div>

        {/* Loan Issuance Summary */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Loan Issuance</h3>
          <p className="text-2xl font-bold text-accent">€45,000 disbursed</p>
          <p className="text-sm text-muted-foreground mb-4">via NeoCard - M-Pasa</p>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div>
              <p className="text-sm text-muted-foreground">Applications</p>
              <p className="text-xl font-semibold text-foreground">2,230</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Approval Rate</p>
              <p className="text-xl font-semibold text-foreground">37.6 %</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Average Loan Amount</p>
              <p className="text-xl font-semibold text-foreground">€225</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="loans" className="w-full">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="loans">Loans</TabsTrigger>
          <TabsTrigger value="repayments">Repayments</TabsTrigger>
          <TabsTrigger value="collections">Collections</TabsTrigger>
        </TabsList>

        {/* Loans Tab */}
        <TabsContent value="loans" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Loan Issuance Table */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">Loan Issuance</h3>
                <p className="text-sm text-muted-foreground">445 disbursed via NeoCard - M-Pesa</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Loan</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {loanIssuance.map((item, i) => (
                    <tr key={i} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-primary">{item.loan}</td>
                      <td className="px-4 py-3 text-right text-foreground">{item.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Loan Summary Card */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Loans Issued</span>
                  <span className="text-lg font-semibold text-foreground">445</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pending Approval</span>
                  <span className="text-lg font-semibold text-foreground">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rejected</span>
                  <span className="text-lg font-semibold text-destructive">12</span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Repayments Tab */}
        <TabsContent value="repayments" className="mt-6">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">Repayment History</h3>
              <p className="text-sm text-muted-foreground">Recent loan repayments and payment methods</p>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">User</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Method</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {repayments.map((item, i) => (
                  <tr key={i} className="hover:bg-secondary/30">
                    <td className="px-4 py-3 text-primary">{item.user}</td>
                    <td className="px-4 py-3 text-foreground">{item.amount}</td>
                    <td className="px-4 py-3 text-muted-foreground">{item.date}</td>
                    <td className="px-4 py-3 text-muted-foreground">{item.method}</td>
                    <td className="px-4 py-3">
                      <StatusBadge 
                        status={item.status} 
                        label="Paid" 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Collections Tab */}
        <TabsContent value="collections" className="mt-6">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">Collections Snapshot</h3>
              <p className="text-sm text-muted-foreground">Active collection cases and payment status</p>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">User</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {collections.map((item, i) => (
                  <tr key={i} className="hover:bg-secondary/30">
                    <td className="px-4 py-3 text-primary">{item.user}</td>
                    <td className="px-4 py-3 text-foreground">{item.amount}</td>
                    <td className="px-4 py-3 text-muted-foreground">{item.dueDate}</td>
                    <td className="px-4 py-3">
                      {item.status ? (
                        <StatusBadge 
                          status={item.status} 
                          label={
                            item.status === "error" ? "Delinquent" :
                            item.status === "warning" ? "Partial" :
                            "Paid"
                          } 
                        />
                      ) : (
                        <span className="text-sm text-muted-foreground">Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
