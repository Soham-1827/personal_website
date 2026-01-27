"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { StatCard } from "@/components/ui/StatCard";
import { siteConfig } from "@/lib/constants";

const stats = [
  { value: "3.95", label: "GPA" },
  { value: "1,500+", label: "Users Served" },
  { value: "2x", label: "Hackathon Wins" },
  { value: "<200ms", label: "Avg Latency" },
];

export function About() {
  return (
    <Section id="about" className="relative overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left: Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            title="About Me"
            subtitle="Passionate about building scalable AI systems"
            className="mb-8 text-left"
          />
          <div className="space-y-6 text-lg text-white/60 leading-relaxed">
            <p>
              I'm a Computer Science student at <span className="text-white font-medium">Arizona State University</span> with a minor in Data Science. 
              My journey in tech is driven by a curiosity to understand how complex systems work and a desire to build tools that make a real impact.
            </p>
            <p>
              Previously, I was an AI/ML Intern at <span className="text-white font-medium">Bayer</span>, where I built an enterprise-grade MCP server 
              that serves over 1,500 employees. Currently, I'm a Researcher at <span className="text-white font-medium">ASU CodeLab</span> working on multi-agent systems.
            </p>
            <p>
              When I'm not coding, you can find me competing in hackathons, exploring new AI models, or building combat robots.
            </p>
          </div>
        </motion.div>

        {/* Right: Stats Grid */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <StatCard value={stat.value} label={stat.label} className="h-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
