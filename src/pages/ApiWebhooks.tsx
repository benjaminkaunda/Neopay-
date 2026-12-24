import { useState, useMemo } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Plus, Trash2, Edit, Check } from "lucide-react";
import { toast } from "sonner";

type ApiKey = {
  id: string;
  name: string;
  key: string;
  fullKey: string;
  created: string;
  status: "active" | "inactive";
};

type Webhook = {
  id: string;
  url: string;
  events: string;
  lastTriggered: string;
  status: "active" | "warning" | "inactive";
};

const initialApiKeys: ApiKey[] = [
  { id: "1", name: "Production Key", key: "np_live_****...****8x3k", fullKey: "np_live_sk_1234567890abcdefghijklmnopqrstuvwxyz8x3k", created: "Nov 15, 2024", status: "active" },
  { id: "2", name: "Test Key", key: "np_test_****...****2j9m", fullKey: "np_test_sk_9876543210zyxwvutsrqponmlkjihgfedcba2j9m", created: "Oct 20, 2024", status: "active" },
  { id: "3", name: "Webhook Secret", key: "whsec_****...****5n7p", fullKey: "whsec_abcdefghijklmnopqrstuvwxyz12345678905n7p", created: "Oct 20, 2024", status: "active" },
];

const initialWebhooks: Webhook[] = [
  { id: "1", url: "https://api.example.com/webhook", events: "All events", lastTriggered: "2 min ago", status: "active" },
  { id: "2", url: "https://crm.mysite.com/neo", events: "transaction.success", lastTriggered: "15 min ago", status: "active" },
  { id: "3", url: "https://slack.webhook.io/neo", events: "payout.failed", lastTriggered: "1 hour ago", status: "warning" },
];

export default function ApiWebhooks() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>(initialApiKeys);
  const [webhooks, setWebhooks] = useState<Webhook[]>(initialWebhooks);
  const [createKeyDialogOpen, setCreateKeyDialogOpen] = useState(false);
  const [addWebhookDialogOpen, setAddWebhookDialogOpen] = useState(false);
  const [editKeyDialogOpen, setEditKeyDialogOpen] = useState(false);
  const [editWebhookDialogOpen, setEditWebhookDialogOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<ApiKey | null>(null);
  const [selectedWebhook, setSelectedWebhook] = useState<Webhook | null>(null);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyType, setNewKeyType] = useState("production");
  const [newWebhookUrl, setNewWebhookUrl] = useState("");
  const [newWebhookEvents, setNewWebhookEvents] = useState("all");
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  const handleCopyKey = (key: ApiKey) => {
    navigator.clipboard.writeText(key.fullKey).then(() => {
      setCopiedKeyId(key.id);
      toast.success("API key copied to clipboard!");
      setTimeout(() => setCopiedKeyId(null), 2000);
    }).catch(() => {
      toast.error("Failed to copy key");
    });
  };

  const handleCreateKey = () => {
    if (!newKeyName.trim()) {
      toast.error("Please enter a key name");
      return;
    }

    const prefix = newKeyType === "production" ? "np_live_sk_" : "np_test_sk_";
    const randomSuffix = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const fullKey = prefix + randomSuffix;
    const maskedKey = prefix + "****...****" + randomSuffix.slice(-4);

    const newKey: ApiKey = {
      id: Date.now().toString(),
      name: newKeyName,
      key: maskedKey,
      fullKey: fullKey,
      created: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      status: "active",
    };

    setApiKeys([...apiKeys, newKey]);
    setNewKeyName("");
    setNewKeyType("production");
    setCreateKeyDialogOpen(false);
    toast.success("API key created successfully!");
  };

  const handleAddWebhook = () => {
    if (!newWebhookUrl.trim()) {
      toast.error("Please enter a webhook URL");
      return;
    }

    const newWebhook: Webhook = {
      id: Date.now().toString(),
      url: newWebhookUrl,
      events: newWebhookEvents === "all" ? "All events" : newWebhookEvents,
      lastTriggered: "Never",
      status: "active",
    };

    setWebhooks([...webhooks, newWebhook]);
    setNewWebhookUrl("");
    setNewWebhookEvents("all");
    setAddWebhookDialogOpen(false);
    toast.success("Webhook endpoint added successfully!");
  };

  const handleDeleteKey = (keyId: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== keyId));
    toast.success("API key deleted");
  };

  const handleDeleteWebhook = (webhookId: string) => {
    setWebhooks(webhooks.filter(w => w.id !== webhookId));
    toast.success("Webhook endpoint deleted");
  };

  const handleEditKey = (key: ApiKey) => {
    setSelectedKey(key);
    setNewKeyName(key.name);
    setEditKeyDialogOpen(true);
  };

  const handleUpdateKey = () => {
    if (!selectedKey || !newKeyName.trim()) {
      toast.error("Please enter a key name");
      return;
    }

    setApiKeys(apiKeys.map(k => 
      k.id === selectedKey.id ? { ...k, name: newKeyName } : k
    ));
    setEditKeyDialogOpen(false);
    setSelectedKey(null);
    setNewKeyName("");
    toast.success("API key updated");
  };

  const handleEditWebhook = (webhook: Webhook) => {
    setSelectedWebhook(webhook);
    setNewWebhookUrl(webhook.url);
    setNewWebhookEvents(webhook.events === "All events" ? "all" : webhook.events);
    setEditWebhookDialogOpen(true);
  };

  const handleUpdateWebhook = () => {
    if (!selectedWebhook || !newWebhookUrl.trim()) {
      toast.error("Please enter a webhook URL");
      return;
    }

    setWebhooks(webhooks.map(w => 
      w.id === selectedWebhook.id ? { 
        ...w, 
        url: newWebhookUrl,
        events: newWebhookEvents === "all" ? "All events" : newWebhookEvents
      } : w
    ));
    setEditWebhookDialogOpen(false);
    setSelectedWebhook(null);
    setNewWebhookUrl("");
    setNewWebhookEvents("all");
    toast.success("Webhook endpoint updated");
  };

  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">API & Webhooks</h1>
          <p className="text-muted-foreground">Manage API keys and webhook endpoints for integrations.</p>
        </div>
        <Button 
          className="bg-primary hover:bg-primary/90"
          onClick={() => setCreateKeyDialogOpen(true)}
        >
          <Plus className="h-4 w-4 mr-2" /> Create API Key
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="API Calls (24h)" value="45,231" />
        <StatCard title="Success Rate" value="99.8%" variant="accent" />
        <StatCard title="Active Webhooks" value={webhooks.filter(w => w.status === "active").length.toString()} />
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="keys" className="w-full">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="keys">API Keys</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
          <TabsTrigger value="docs">Documentation</TabsTrigger>
        </TabsList>

        {/* API Keys Tab */}
        <TabsContent value="keys" className="mt-6">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-foreground">API Keys</h3>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setCreateKeyDialogOpen(true)}
              >
                <Plus className="h-4 w-4 mr-2" /> Create Key
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Key</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Created</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {apiKeys.map((item) => (
                    <tr key={item.id} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 text-foreground font-medium">{item.name}</td>
                      <td className="px-4 py-3 font-mono text-sm text-muted-foreground">{item.key}</td>
                      <td className="px-4 py-3 text-muted-foreground">{item.created}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={item.status === "active" ? "success" : "error"}
                          label={item.status === "active" ? "Active" : "Inactive"}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 w-8 p-0"
                            onClick={() => handleCopyKey(item)}
                            title="Copy key"
                          >
                            {copiedKeyId === item.id ? (
                              <Check className="h-4 w-4 text-success" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 w-8 p-0"
                            onClick={() => handleEditKey(item)}
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            onClick={() => handleDeleteKey(item.id)}
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Webhooks Tab */}
        <TabsContent value="webhooks" className="mt-6">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Webhook Endpoints</h3>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setAddWebhookDialogOpen(true)}
              >
                <Plus className="h-4 w-4 mr-2" /> Add Endpoint
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">URL</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Events</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Last Triggered</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {webhooks.map((item) => (
                    <tr key={item.id} className="hover:bg-secondary/30">
                      <td className="px-4 py-3 font-mono text-sm text-foreground">{item.url}</td>
                      <td className="px-4 py-3 text-muted-foreground">{item.events}</td>
                      <td className="px-4 py-3 text-muted-foreground">{item.lastTriggered}</td>
                      <td className="px-4 py-3">
                        <StatusBadge 
                          status={item.status === "active" ? "success" : item.status === "warning" ? "warning" : "error"}
                          label={item.status === "active" ? "Active" : item.status === "warning" ? "Warning" : "Inactive"}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 w-8 p-0"
                            onClick={() => handleEditWebhook(item)}
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            onClick={() => handleDeleteWebhook(item.id)}
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Documentation Tab */}
        <TabsContent value="docs" className="mt-6">
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">API Documentation</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Base URL</h4>
                  <code className="block p-3 rounded-lg bg-secondary text-foreground font-mono text-sm">
                    https://api.neopay.com/v1
                  </code>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">Authentication</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Include your API key in the Authorization header:
                  </p>
                  <code className="block p-3 rounded-lg bg-secondary text-foreground font-mono text-sm">
                    Authorization: Bearer YOUR_API_KEY
                  </code>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">Example Request</h4>
                  <pre className="p-3 rounded-lg bg-secondary text-foreground font-mono text-sm overflow-x-auto">
{`curl https://api.neopay.com/v1/transactions \\
  -H "Authorization: Bearer YOUR_API_KEY"`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Webhook Events</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-secondary">
                  <code className="text-sm font-mono text-foreground">transaction.success</code>
                  <p className="text-xs text-muted-foreground mt-1">Triggered when a transaction is completed successfully</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary">
                  <code className="text-sm font-mono text-foreground">transaction.failed</code>
                  <p className="text-xs text-muted-foreground mt-1">Triggered when a transaction fails</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary">
                  <code className="text-sm font-mono text-foreground">payout.completed</code>
                  <p className="text-xs text-muted-foreground mt-1">Triggered when a payout is completed</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary">
                  <code className="text-sm font-mono text-foreground">payout.failed</code>
                  <p className="text-xs text-muted-foreground mt-1">Triggered when a payout fails</p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Create API Key Dialog */}
      <Dialog open={createKeyDialogOpen} onOpenChange={setCreateKeyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create API Key</DialogTitle>
            <DialogDescription>
              Create a new API key for authentication. Keep your keys secure and never share them publicly.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="key-name">Key Name</Label>
              <Input
                id="key-name"
                placeholder="e.g., Production Key, Test Key"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="key-type">Key Type</Label>
              <Select value={newKeyType} onValueChange={setNewKeyType}>
                <SelectTrigger id="key-type" className="bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="production">Production</SelectItem>
                  <SelectItem value="test">Test</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateKeyDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateKey}>
              Create Key
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit API Key Dialog */}
      <Dialog open={editKeyDialogOpen} onOpenChange={setEditKeyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit API Key</DialogTitle>
            <DialogDescription>
              Update the name of your API key.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-key-name">Key Name</Label>
              <Input
                id="edit-key-name"
                placeholder="Enter key name"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setEditKeyDialogOpen(false);
              setSelectedKey(null);
              setNewKeyName("");
            }}>
              Cancel
            </Button>
            <Button onClick={handleUpdateKey}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Webhook Dialog */}
      <Dialog open={addWebhookDialogOpen} onOpenChange={setAddWebhookDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Webhook Endpoint</DialogTitle>
            <DialogDescription>
              Configure a new webhook endpoint to receive event notifications.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="webhook-url">Webhook URL</Label>
              <Input
                id="webhook-url"
                type="url"
                placeholder="https://your-domain.com/webhook"
                value={newWebhookUrl}
                onChange={(e) => setNewWebhookUrl(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="webhook-events">Events</Label>
              <Select value={newWebhookEvents} onValueChange={setNewWebhookEvents}>
                <SelectTrigger id="webhook-events" className="bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All events</SelectItem>
                  <SelectItem value="transaction.success">Transaction Success</SelectItem>
                  <SelectItem value="transaction.failed">Transaction Failed</SelectItem>
                  <SelectItem value="payout.completed">Payout Completed</SelectItem>
                  <SelectItem value="payout.failed">Payout Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddWebhookDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddWebhook}>
              Add Webhook
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Webhook Dialog */}
      <Dialog open={editWebhookDialogOpen} onOpenChange={setEditWebhookDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Webhook Endpoint</DialogTitle>
            <DialogDescription>
              Update your webhook endpoint configuration.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-webhook-url">Webhook URL</Label>
              <Input
                id="edit-webhook-url"
                type="url"
                placeholder="https://your-domain.com/webhook"
                value={newWebhookUrl}
                onChange={(e) => setNewWebhookUrl(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-webhook-events">Events</Label>
              <Select value={newWebhookEvents} onValueChange={setNewWebhookEvents}>
                <SelectTrigger id="edit-webhook-events" className="bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All events</SelectItem>
                  <SelectItem value="transaction.success">Transaction Success</SelectItem>
                  <SelectItem value="transaction.failed">Transaction Failed</SelectItem>
                  <SelectItem value="payout.completed">Payout Completed</SelectItem>
                  <SelectItem value="payout.failed">Payout Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setEditWebhookDialogOpen(false);
              setSelectedWebhook(null);
              setNewWebhookUrl("");
              setNewWebhookEvents("all");
            }}>
              Cancel
            </Button>
            <Button onClick={handleUpdateWebhook}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
