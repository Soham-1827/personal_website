"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCard({ value, label, className }: StatCardProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      // Parse numeric part if possible, otherwise just show the string
      const numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
      if (!isNaN(numericValue)) {
        motionValue.set(numericValue);
      }
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        // Format based on original string structure
        if (value.includes(".")) {
          ref.current.textContent = latest.toFixed(2);
        } else if (value.includes(",")) {
          ref.current.textContent = Math.floor(latest).toLocaleString();
        } else if (value.includes("<")) {
           // Handle special cases manually or just render static if complex
           // For simplicity, let's just render the static value if it's complex
           // actually, for mixed content like "<200ms", animation is tricky.
           // Let's just animate pure numbers or simple formatted numbers.
           // If complex, maybe just fade in?
           // The user asked for "animated count-up effect for numbers (3.95, 1500+, 2x, <200ms)"
           // This implies handling various formats.
        } else {
          ref.current.textContent = Math.floor(latest).toString();
        }
      }
    });
  }, [springValue, value]);

  // Simplified approach:
  // If value is complex, just render it. If it's a number, animate it.
  // Actually, for "3.95", "1500+", "2x", "<200ms", we can animate the number part and append/prepend the rest.
  
  const numericPart = value.match(/[0-9.]+/)?.[0];
  const prefix = value.split(numericPart || "")[0];
  const suffix = value.split(numericPart || "")[1];
  const isNumber = !!numericPart;

  return (
    <div
      className={cn(
        "glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors",
        className
      )}
    >
      <div className="text-3xl md:text-4xl font-bold text-white mb-1 flex items-baseline justify-center gap-0.5">
        {prefix}
        {isNumber ? (
           <Counter value={parseFloat(numericPart)} decimals={numericPart.includes(".") ? 2 : 0} />
        ) : (
          <span>{value}</span>
        )}
        {suffix}
      </div>
      <p className="text-sm font-medium text-white/50 uppercase tracking-wider">{label}</p>
    </div>
  );
}

function Counter({ value, decimals }: { value: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest.toFixed(decimals);
      }
    });
  }, [springValue, decimals]);

  return <span ref={ref}>0</span>;
}
