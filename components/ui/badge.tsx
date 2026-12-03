import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-pulse-accent/15 text-pulse-accent",
        secondary: "border-pulse-border bg-pulse-panel-hover text-pulse-muted",
        up: "border-transparent bg-pulse-up/15 text-pulse-up",
        down: "border-transparent bg-pulse-down/15 text-pulse-down",
        outline: "border-pulse-border text-pulse-muted",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
