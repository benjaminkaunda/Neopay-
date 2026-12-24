import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 shadow-[0_0_12px_rgba(255,215,0,0.3),0_0_24px_rgba(255,215,0,0.2)] focus:outline-none focus:ring-2 focus:ring-[#FFD700] focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80 hover:shadow-[0_0_15px_rgba(255,215,0,0.4),0_0_30px_rgba(255,215,0,0.3)]",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-[0_0_15px_rgba(255,215,0,0.4),0_0_30px_rgba(255,215,0,0.3)]",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80 hover:shadow-[0_0_15px_rgba(255,215,0,0.4),0_0_30px_rgba(255,215,0,0.3)]",
        outline: "text-foreground border-[#FFD700]/40 hover:border-[#FFD700]/60 hover:shadow-[0_0_15px_rgba(255,215,0,0.4),0_0_30px_rgba(255,215,0,0.3)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
