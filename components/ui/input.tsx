import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-pulse-border bg-pulse-panel px-3.5 py-2 text-sm text-pulse-fg shadow-sm placeholder:text-pulse-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pulse-accent/25 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
