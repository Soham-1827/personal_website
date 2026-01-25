"use client";

import { cn } from "@/lib/utils";

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "muted";
  size?: "sm" | "md";
}

export function Tag({ className, variant = "default", size = "sm", ...props }: TagProps) {
  const variants = {
    default: "bg-white/5 text-white/70 border-white/10",
    accent: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    muted: "bg-white/[0.03] text-white/50 border-white/[0.06]",
  };

  const sizes = {
    sm: "px-2.5 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border font-medium transition-colors",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
