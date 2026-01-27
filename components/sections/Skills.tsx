"use client";

import { motion } from "framer-motion";
import { Code, Brain, Globe, Database, Terminal, Cpu } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { skillCategories } from "@/data/skills";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code,
  brain: Brain,
  globe: Globe,
  database: Database,
  terminal: Terminal,
  cpu: Cpu,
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
    transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as any },
  },
};

export function Skills() {
  return (
    <Section id="skills" className="relative">
      <SectionHeader
        title="Technical Arsenal"
        subtitle="Tools and technologies I use to bring ideas to life"
        className="mb-16"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {skillCategories.map((category, index) => {
          const Icon = icons[category.icon] || Code;

          return (
            <motion.div
              key={category.name}
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 hover:bg-white/5 transition-colors duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center rounded-lg bg-white/5 border border-white/5 px-3 py-1.5 text-sm text-white/70 hover:text-white hover:border-white/20 transition-all duration-200 cursor-default"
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
