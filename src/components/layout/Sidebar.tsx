import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Activity,
  Wallet,
  Lock,
  CreditCard,
  Landmark,
  Shield,
  Receipt,
  BarChart3,
  FileText,
  Code,
  Settings,
  ChevronLeft,
  ChevronRight,
  FileSignature,
  ClipboardCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const navItems = [
  { path: "/", label: "Overview", icon: LayoutDashboard },
  { path: "/transactions", label: "Live Transactions", icon: Activity },
  { path: "/payouts", label: "Payout Queue", icon: Wallet },
  { path: "/escrow", label: "Escrow & Blocks", icon: Lock },
  { path: "/payment-methods", label: "Payment Methods", icon: CreditCard },
  { path: "/loans", label: "Loans & Credit", icon: Landmark },
  { path: "/proof-center", label: "7-Layer Proof", icon: Shield },
  { path: "/billing", label: "Billing", icon: Receipt },
  { path: "/mou", label: "MOU Archive", icon: FileSignature },
  { path: "/acceptance", label: "Acceptance", icon: ClipboardCheck },
  { path: "/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/reports", label: "Reports", icon: FileText },
  { path: "/api", label: "API & Webhooks", icon: Code },
  { path: "/security", label: "Security & Admin", icon: Settings },
];

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  return (
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-[#FFD700]/40 transition-all duration-300 shadow-[4px_0_20px_rgba(255,215,0,0.3),4px_0_40px_rgba(255,215,0,0.2)]",
          isOpen ? "w-64" : "w-16"
        )}
      >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
          {isOpen && (
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">N</span>
              </div>
              <span className="text-lg font-semibold text-foreground">NeoPay</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="h-8 w-8 text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent"
          >
            {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-sidebar-accent text-[#FFD700] border-l-4 border-[#FFD700] gold-neon-glow gold-neon-text shadow-[0_0_20px_rgba(255,215,0,0.5),0_0_40px_rgba(255,215,0,0.3)]"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:border-l-2 hover:border-[#FFD700]/40 hover:shadow-[0_0_12px_rgba(255,215,0,0.25)]"
                )
              }
            >
              <item.icon className={cn("h-5 w-5 flex-shrink-0", !isOpen && "mx-auto")} />
              {isOpen && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        {isOpen && (
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary text-xs font-medium">JD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">John Doe</p>
                <p className="text-xs text-muted-foreground truncate">Admin</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
