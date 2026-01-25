"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Trophy, MapPin } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { timelineItems } from "@/data/timeline";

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
    transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] },
  },
};

const timelineIcons = {
  education: GraduationCap,
  work: Briefcase,
  achievement: Trophy,
};

export function About() {
  return (
    <Section id="about">
      <SectionHeader
        title="Experience"
        subtitle="Building AI-powered solutions from academia to industry"
      />

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-1/2" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8 md:space-y-12"
        >
          {timelineItems.map((item, index) => {
            const Icon = timelineIcons[item.type];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative flex items-start gap-6 md:gap-8 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-violet-600/20 border border-violet-500/30 z-10">
                  <Icon className="h-4 w-4 text-violet-400" />
                </div>

                {/* Content Card */}
                <div
                  className={`ml-14 md:ml-0 flex-1 glass-card rounded-2xl p-6 ${
                    isEven ? "md:mr-[calc(50%+2rem)]" : "md:ml-[calc(50%+2rem)]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
                    <span>{item.startDate} – {item.endDate}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium text-white">{item.title}</h3>
                  <p className="text-violet-400 text-sm mt-0.5">{item.organization}</p>
                  <p className="mt-3 text-sm text-white/50 leading-relaxed">{item.description}</p>

                  {item.highlights && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center rounded-lg bg-white/5 border border-white/5 px-2.5 py-1 text-xs text-white/60"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
