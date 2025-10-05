import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "primary" | "accent" | "warning" | "error" | "neutral";
  size?: "sm" | "md" | "lg";
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full font-medium",
          {
            // Variants
            "bg-asc-primary/10 text-asc-primary": variant === "primary",
            "bg-asc-accent/10 text-asc-accent": variant === "accent",
            "bg-asc-warning/10 text-asc-warning": variant === "warning",
            "bg-asc-error/10 text-asc-error": variant === "error",
            "bg-asc-neutral-100 text-asc-neutral-600": variant === "neutral",
            "bg-asc-neutral-200 text-asc-neutral-900": variant === "default",
          },
          {
            // Sizes
            "px-2 py-0.5 text-xs": size === "sm",
            "px-2.5 py-1 text-sm": size === "md",
            "px-3 py-1.5 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
