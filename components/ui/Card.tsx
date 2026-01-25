"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  as?: "div" | "article";
}

export function Card({ className, hover = true, as = "div", children, ...props }: CardProps) {
  const Component = as;

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.2 }}
    >
      <Component
        className={cn(
          "glass-card rounded-2xl p-6 md:p-8",
          hover && "glow-hover cursor-pointer",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg md:text-xl font-medium text-white", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm md:text-base text-white/60 leading-relaxed", className)} {...props} />
  );
}
