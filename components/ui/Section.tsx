"use client";

import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { motion } from "framer-motion";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  containerSize?: "default" | "narrow" | "wide";
}

export function Section({ children, className, id, containerSize = "default" }: SectionProps) {
  return (
    <section id={id} className={cn("py-24 lg:py-32", className)}>
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({ title, subtitle, className, align = "left" }: SectionHeaderProps) {
  return (
    <div className={cn("mb-16 md:mb-20", align === "center" && "text-center mx-auto", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          {title}
          <span className="text-primary">.</span>
        </h2>
        
        {subtitle && (
          <p className="text-lg md:text-xl text-white/50 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}

        <div className={cn(
          "mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-primary to-secondary opacity-80",
          align === "center" && "mx-auto"
        )} />
      </motion.div>
    </div>
  );
}
