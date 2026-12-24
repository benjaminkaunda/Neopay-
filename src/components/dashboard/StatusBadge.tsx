import { cn } from "@/lib/utils";

type StatusType = "success" | "pending" | "error" | "warning" | "info";

interface StatusBadgeProps {
  status: StatusType;
  label: string;
  className?: string;
}

const statusStyles: Record<StatusType, string> = {
  success: "bg-success/20 text-success border-success/30",
  pending: "bg-warning/20 text-warning border-warning/30",
  error: "bg-destructive/20 text-destructive border-destructive/30",
  warning: "bg-accent/20 text-accent border-accent/30",
  info: "bg-primary/20 text-primary border-primary/30",
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium shadow-[0_0_10px_rgba(255,215,0,0.3),0_0_20px_rgba(255,215,0,0.2)] transition-all duration-200 hover:shadow-[0_0_15px_rgba(255,215,0,0.4),0_0_30px_rgba(255,215,0,0.3)]",
        statusStyles[status],
        className
      )}
    >
      {label}
    </span>
  );
}
