import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pulse-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-pulse-bg disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-pulse-fg text-pulse-ink shadow-sm hover:bg-pulse-fg/90",
        secondary:
          "bg-pulse-panel text-pulse-fg border border-pulse-border shadow-sm hover:bg-pulse-panel-hover",
        ghost: "text-pulse-muted hover:bg-pulse-panel-hover hover:text-pulse-fg",
        outline:
          "border border-pulse-border bg-transparent text-pulse-fg hover:bg-pulse-panel",
        destructive: "bg-pulse-down text-white hover:bg-pulse-down/90",
        success: "bg-pulse-up text-white hover:bg-pulse-up/90",
        accent:
          "bg-pulse-accent text-pulse-ink shadow-sm hover:bg-pulse-accent/90",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-full px-3.5 text-xs",
        lg: "h-12 rounded-full px-7 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
