"use client";

import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-xl p-4 md:p-5",
        className
      )}
    >
      <p className="text-display text-2xl md:text-3xl font-semibold text-white">
        {value}
      </p>
      <p className="mt-1 text-sm text-white/50">{label}</p>
    </div>
  );
}
