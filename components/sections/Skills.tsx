"use client";

import { motion } from "framer-motion";
import { Code, Brain, Globe, Database } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { skillCategories } from "@/data/skills";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code,
  brain: Brain,
  globe: Globe,
  database: Database,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] },
  },
};

const levelStyles = {
  beginner: "bg-white/5 text-white/50 border-white/5",
  intermediate: "bg-white/5 text-white/60 border-white/10",
  advanced: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  expert: "bg-violet-600/20 text-violet-200 border-violet-500/30",
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        title="Skills"
        subtitle="Technologies and tools I use to build products"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid sm:grid-cols-2 gap-6"
      >
        {skillCategories.map((category) => {
          const Icon = icons[category.icon] || Code;

          return (
            <motion.div
              key={category.name}
              variants={itemVariants}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-lg bg-violet-500/10 border border-violet-500/20">
                  <Icon className="h-5 w-5 text-violet-400" />
                </div>
                <h3 className="text-lg font-medium text-white">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-sm transition-colors ${levelStyles[skill.level]}`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
