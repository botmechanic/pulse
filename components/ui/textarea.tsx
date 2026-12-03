import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn(
        "flex min-h-[96px] w-full rounded-xl border border-pulse-border bg-pulse-panel px-3.5 py-3 text-sm text-pulse-fg shadow-sm placeholder:text-pulse-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pulse-accent/25 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export { Textarea };
