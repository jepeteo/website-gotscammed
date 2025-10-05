import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "warning" | "error" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        className={cn(
          // Base styles
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          // Variants
          {
            "bg-asc-primary text-white hover:bg-blue-700 focus-visible:ring-asc-primary":
              variant === "primary",
            "bg-asc-neutral-100 text-asc-neutral-900 hover:bg-asc-neutral-200 focus-visible:ring-asc-neutral-600":
              variant === "secondary",
            "bg-asc-accent text-white hover:bg-green-700 focus-visible:ring-asc-accent":
              variant === "accent",
            "bg-asc-warning text-white hover:bg-amber-600 focus-visible:ring-asc-warning":
              variant === "warning",
            "bg-asc-error text-white hover:bg-red-700 focus-visible:ring-asc-error":
              variant === "error",
            "bg-transparent hover:bg-asc-neutral-100 text-asc-neutral-900":
              variant === "ghost",
          },
          // Sizes
          {
            "px-3 py-1.5 text-sm": size === "sm",
            "px-4 py-2.5 text-base": size === "md",
            "px-6 py-3.5 text-lg": size === "lg",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
