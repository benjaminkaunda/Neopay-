import { useState, useMemo } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Wallet, CreditCard, Building, Plus, Edit, Settings, Search, BarChart3 } from "lucide-react";
import { toast } from "sonner";

type PaymentMethod = {
  id: string;
  name: string;
  icon: typeof Wallet;
  status: "active" | "pending" | "disabled";
  payoutsToday: string;
  fee: string;
  minAmount: string;
  maxAmount: string;
  processingTime: string;
  description: string;
};

const initialMethods: PaymentMethod[] = [
  { 
    id: "1", 
    name: "M-Pesa", 
    icon: Wallet, 
    status: "active", 
    payoutsToday: "€32,500", 
    fee: "0.6%", 
    minAmount: "€1",
    maxAmount: "€5,000",
    processingTime: "Instant",
    description: "Mobile money payment method for fast transactions"
  },
  { 
    id: "2", 
    name: "NeoCard", 
    icon: CreditCard, 
    status: "active", 
    payoutsToday: "€24,800", 
    fee: "0.0%", 
    minAmount: "€5",
    maxAmount: "€10,000",
    processingTime: "Instant",
    description: "NeoPay's proprietary card solution with zero fees"
  },
  { 
    id: "3", 
    name: "Bank Transfer", 
    icon: Building, 
    status: "active", 
    payoutsToday: "€5,000", 
    fee: "0.5%", 
    minAmount: "€10",
    maxAmount: "€50,000",
    processingTime: "1-3 business days",
    description: "Traditional bank transfer for large amounts"
  },
];

const usersByMethod = [
  { name: "M-Pesa", users: 12500, percentage: 100 },
  { name: "NeoCard", users: 9300, percentage: 74 },
  { name: "Bank Transfer", users: 5600, percentage: 45 },
];

export default function PaymentMethods() {
  const [methods, setMethods] = useState<PaymentMethod[]>(initialMethods);
  const [addMethodDialogOpen, setAddMethodDialogOpen] = useState(false);
  const [editMethodDialogOpen, setEditMethodDialogOpen] = useState(false);
  const [viewMethodDialogOpen, setViewMethodDialogOpen] = useState(false);
  const [manageKeysDialogOpen, setManageKeysDialogOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Form state
  const [methodName, setMethodName] = useState("");
  const [methodFee, setMethodFee] = useState("");
  const [methodStatus, setMethodStatus] = useState<"active" | "pending" | "disabled">("active");
  const [methodMinAmount, setMethodMinAmount] = useState("");
  const [methodMaxAmount, setMethodMaxAmount] = useState("");
  const [methodProcessingTime, setMethodProcessingTime] = useState("");
  const [methodDescription, setMethodDescription] = useState("");

  // Filter methods
  const filteredMethods = useMemo(() => {
    return methods.filter(method => {
      if (statusFilter !== "all" && method.status !== statusFilter) return false;
      if (searchQuery && !method.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [methods, statusFilter, searchQuery]);

  const handleAddMethod = () => {
    if (!methodName.trim() || !methodFee.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    const iconMap: Record<string, typeof Wallet> = {
      "M-Pesa": Wallet,
      "NeoCard": CreditCard,
      "Bank Transfer": Building,
    };

    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      name: methodName,
      icon: iconMap[methodName] || Wallet,
      status: methodStatus,
      payoutsToday: "€0",
      fee: methodFee + "%",
      minAmount: methodMinAmount || "€1",
      maxAmount: methodMaxAmount || "€10,000",
      processingTime: methodProcessingTime || "Instant",
      description: methodDescription || "Payment method for transactions",
    };

    setMethods([...methods, newMethod]);
    resetForm();
    setAddMethodDialogOpen(false);
    toast.success("Payment method added successfully!");
  };

  const handleEditMethod = () => {
    if (!selectedMethod || !methodName.trim() || !methodFee.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setMethods(methods.map(m => 
      m.id === selectedMethod.id ? {
        ...m,
        name: methodName,
        fee: methodFee + "%",
        status: methodStatus,
        minAmount: methodMinAmount || m.minAmount,
        maxAmount: methodMaxAmount || m.maxAmount,
        processingTime: methodProcessingTime || m.processingTime,
        description: methodDescription || m.description,
      } : m
    ));
    
    resetForm();
    setEditMethodDialogOpen(false);
    setSelectedMethod(null);
    toast.success("Payment method updated successfully!");
  };

  const handleDeleteMethod = (methodId: string) => {
    setMethods(methods.filter(m => m.id !== methodId));
    toast.success("Payment method deleted");
  };

  const handleViewMethod = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setViewMethodDialogOpen(true);
  };

  const handleEditClick = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setMethodName(method.name);
    setMethodFee(method.fee.replace("%", ""));
    setMethodStatus(method.status);
    setMethodMinAmount(method.minAmount);
    setMethodMaxAmount(method.maxAmount);
    setMethodProcessingTime(method.processingTime);
    setMethodDescription(method.description);
    setEditMethodDialogOpen(true);
  };

  const resetForm = () => {
    setMethodName("");
    setMethodFee("");
    setMethodStatus("active");
    setMethodMinAmount("");
    setMethodMaxAmount("");
    setMethodProcessingTime("");
    setMethodDescription("");
  };

  const activeCount = methods.filter(m => m.status === "active").length;
  const pendingCount = methods.filter(m => m.status === "pending").length;
  const disabledCount = methods.filter(m => m.status === "disabled").length;
  const totalCount = methods.length;

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Payment Methods Hub</h1>
          <p className="text-muted-foreground">Configure and monitor NeoPay's available methods for mining payouts and user transactions.</p>
        </div>
        <Button 
          variant="outline" 
          className="border-primary text-primary hover:bg-primary/10"
          onClick={() => {
            resetForm();
            setAddMethodDialogOpen(true);
          }}
        >
          <Plus className="h-4 w-4 mr-2" /> Add Method
        </Button>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="methods">Methods</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6">
          <div className="space-y-6">
            {/* Method Cards */}
            <div className="grid gap-4 md:grid-cols-3">
              {filteredMethods.map((method) => (
                <div 
                  key={method.id} 
                  className="rounded-xl border border-border bg-card p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleViewMethod(method)}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full border-2 border-accent bg-accent/10 flex items-center justify-center">
                      <method.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{method.name}</h3>
                      <p className="text-xs text-muted-foreground">STATUS</p>
                      <StatusBadge 
                        status={method.status === "active" ? "success" : method.status === "pending" ? "pending" : "error"}
                        label={method.status.charAt(0).toUpperCase() + method.status.slice(1)}
                      />
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Payouts Today</p>
                      <p className="text-xl font-semibold text-foreground">{method.payoutsToday}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Transaction Fee</p>
                      <p className="text-xl font-semibold text-foreground">{method.fee}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Config & Users */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Configuration Overview */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Configuration Overview</h3>
                <div className="h-4 rounded-full overflow-hidden flex">
                  {activeCount > 0 && <div className="bg-primary" style={{ width: `${(activeCount / totalCount) * 100}%` }} />}
                  {pendingCount > 0 && <div className="bg-success" style={{ width: `${(pendingCount / totalCount) * 100}%` }} />}
                  {disabledCount > 0 && <div className="bg-destructive" style={{ width: `${(disabledCount / totalCount) * 100}%` }} />}
                </div>
                <div className="mt-4 flex gap-6">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">Active ({activeCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-success" />
                    <span className="text-sm text-muted-foreground">Pending ({pendingCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-destructive" />
                    <span className="text-sm text-muted-foreground">Disabled ({disabledCount})</span>
                  </div>
                </div>
              </div>

              {/* Active Users by Method */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Active Users by Method</h3>
                <div className="space-y-4">
                  {usersByMethod.map((item) => (
                    <div key={item.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{item.name}</span>
                        <span className="text-foreground">{(item.users / 1000).toFixed(1)}k</span>
                      </div>
                      <Progress value={item.percentage} className="h-2 bg-secondary" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Methods Tab */}
        <TabsContent value="methods" className="mt-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px] bg-secondary border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="disabled">Disabled</SelectItem>
                </SelectContent>
              </Select>

              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search methods..."
                  className="pl-10 bg-secondary border-border"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredMethods.map((method) => (
                <div key={method.id} className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full border-2 border-accent bg-accent/10 flex items-center justify-center">
                        <method.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{method.name}</h3>
                        <StatusBadge 
                          status={method.status === "active" ? "success" : method.status === "pending" ? "pending" : "error"}
                          label={method.status.charAt(0).toUpperCase() + method.status.slice(1)}
                        />
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0"
                        onClick={() => handleEditClick(method)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        onClick={() => handleDeleteMethod(method.id)}
                      >
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fee:</span>
                      <span className="text-foreground font-medium">{method.fee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Payouts Today:</span>
                      <span className="text-foreground font-medium">{method.payoutsToday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Processing:</span>
                      <span className="text-foreground font-medium">{method.processingTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Configuration Tab */}
        <TabsContent value="configuration" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">API Keys</h3>
              <p className="text-sm text-muted-foreground mb-4">Create and manage API keys for external webhook calls</p>
              <Button variant="outline" onClick={() => setManageKeysDialogOpen(true)}>
                <Settings className="h-4 w-4 mr-2" /> Manage Keys
              </Button>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">Account Management</h3>
              <p className="text-sm text-muted-foreground mb-4">Configure account settings and preferences</p>
              <Button variant="outline" onClick={() => setManageKeysDialogOpen(true)}>
                <Settings className="h-4 w-4 mr-2" /> Manage Settings
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="mt-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Payment Method Analytics</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-3">Usage Statistics</h4>
                <div className="space-y-3">
                  {usersByMethod.map((item) => (
                    <div key={item.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{item.name}</span>
                        <span className="text-foreground font-medium">{(item.users / 1000).toFixed(1)}k users</span>
                      </div>
                      <Progress value={item.percentage} className="h-2 bg-secondary" />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground mb-3">Performance Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 rounded-lg bg-secondary/30">
                    <span className="text-sm text-muted-foreground">Total Methods</span>
                    <span className="text-foreground font-semibold">{totalCount}</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-secondary/30">
                    <span className="text-sm text-muted-foreground">Active Methods</span>
                    <span className="text-foreground font-semibold">{activeCount}</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-secondary/30">
                    <span className="text-sm text-muted-foreground">Total Users</span>
                    <span className="text-foreground font-semibold">27.4k</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add Method Dialog */}
      <Dialog open={addMethodDialogOpen} onOpenChange={setAddMethodDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
            <DialogDescription>
              Configure a new payment method for your platform.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="method-name">Method Name *</Label>
              <Input
                id="method-name"
                placeholder="e.g., PayPal, Stripe"
                value={methodName}
                onChange={(e) => setMethodName(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="method-fee">Transaction Fee (%) *</Label>
                <Input
                  id="method-fee"
                  type="number"
                  step="0.1"
                  placeholder="0.5"
                  value={methodFee}
                  onChange={(e) => setMethodFee(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="method-status">Status</Label>
                <Select value={methodStatus} onValueChange={(v: "active" | "pending" | "disabled") => setMethodStatus(v)}>
                  <SelectTrigger id="method-status" className="bg-secondary border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="disabled">Disabled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="method-min">Minimum Amount</Label>
                <Input
                  id="method-min"
                  placeholder="€1"
                  value={methodMinAmount}
                  onChange={(e) => setMethodMinAmount(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="method-max">Maximum Amount</Label>
                <Input
                  id="method-max"
                  placeholder="€10,000"
                  value={methodMaxAmount}
                  onChange={(e) => setMethodMaxAmount(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="method-time">Processing Time</Label>
              <Input
                id="method-time"
                placeholder="Instant, 1-3 business days"
                value={methodProcessingTime}
                onChange={(e) => setMethodProcessingTime(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="method-desc">Description</Label>
              <Input
                id="method-desc"
                placeholder="Brief description of the payment method"
                value={methodDescription}
                onChange={(e) => setMethodDescription(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setAddMethodDialogOpen(false);
              resetForm();
            }}>
              Cancel
            </Button>
            <Button onClick={handleAddMethod}>
              Add Method
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Method Dialog */}
      <Dialog open={editMethodDialogOpen} onOpenChange={setEditMethodDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Payment Method</DialogTitle>
            <DialogDescription>
              Update the configuration for {selectedMethod?.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-method-name">Method Name *</Label>
              <Input
                id="edit-method-name"
                value={methodName}
                onChange={(e) => setMethodName(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-method-fee">Transaction Fee (%) *</Label>
                <Input
                  id="edit-method-fee"
                  type="number"
                  step="0.1"
                  value={methodFee}
                  onChange={(e) => setMethodFee(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-method-status">Status</Label>
                <Select value={methodStatus} onValueChange={(v: "active" | "pending" | "disabled") => setMethodStatus(v)}>
                  <SelectTrigger id="edit-method-status" className="bg-secondary border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="disabled">Disabled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-method-min">Minimum Amount</Label>
                <Input
                  id="edit-method-min"
                  value={methodMinAmount}
                  onChange={(e) => setMethodMinAmount(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-method-max">Maximum Amount</Label>
                <Input
                  id="edit-method-max"
                  value={methodMaxAmount}
                  onChange={(e) => setMethodMaxAmount(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-method-time">Processing Time</Label>
              <Input
                id="edit-method-time"
                value={methodProcessingTime}
                onChange={(e) => setMethodProcessingTime(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-method-desc">Description</Label>
              <Input
                id="edit-method-desc"
                value={methodDescription}
                onChange={(e) => setMethodDescription(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setEditMethodDialogOpen(false);
              setSelectedMethod(null);
              resetForm();
            }}>
              Cancel
            </Button>
            <Button onClick={handleEditMethod}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Method Dialog */}
      <Dialog open={viewMethodDialogOpen} onOpenChange={setViewMethodDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedMethod?.name}</DialogTitle>
            <DialogDescription>
              Payment method details and configuration
            </DialogDescription>
          </DialogHeader>
          {selectedMethod && (
            <div className="py-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full border-2 border-accent bg-accent/10 flex items-center justify-center">
                  <selectedMethod.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <StatusBadge 
                    status={selectedMethod.status === "active" ? "success" : selectedMethod.status === "pending" ? "pending" : "error"}
                    label={selectedMethod.status.charAt(0).toUpperCase() + selectedMethod.status.slice(1)}
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-sm text-muted-foreground">Transaction Fee</Label>
                  <p className="text-foreground font-medium">{selectedMethod.fee}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Payouts Today</Label>
                  <p className="text-foreground font-medium">{selectedMethod.payoutsToday}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Minimum Amount</Label>
                  <p className="text-foreground font-medium">{selectedMethod.minAmount}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Maximum Amount</Label>
                  <p className="text-foreground font-medium">{selectedMethod.maxAmount}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Processing Time</Label>
                  <p className="text-foreground font-medium">{selectedMethod.processingTime}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Description</Label>
                <p className="text-foreground mt-1">{selectedMethod.description}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewMethodDialogOpen(false)}>
              Close
            </Button>
            {selectedMethod && (
              <Button onClick={() => {
                handleEditClick(selectedMethod);
                setViewMethodDialogOpen(false);
              }}>
                Edit
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Manage Keys Dialog */}
      <Dialog open={manageKeysDialogOpen} onOpenChange={setManageKeysDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Manage API Keys</DialogTitle>
            <DialogDescription>
              Create and manage API keys for payment method integrations.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="p-4 rounded-lg bg-secondary/30">
              <p className="text-sm text-foreground mb-2">Production Key</p>
              <code className="text-xs text-muted-foreground font-mono">pm_live_****...****8x3k</code>
            </div>
            <div className="p-4 rounded-lg bg-secondary/30">
              <p className="text-sm text-foreground mb-2">Test Key</p>
              <code className="text-xs text-muted-foreground font-mono">pm_test_****...****2j9m</code>
            </div>
            <Button variant="outline" className="w-full">
              <Plus className="h-4 w-4 mr-2" /> Create New Key
            </Button>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setManageKeysDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
