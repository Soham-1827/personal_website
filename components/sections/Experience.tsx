"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Trophy, MapPin, Calendar } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { timelineItems } from "@/data/timeline";

const timelineIcons = {
  education: GraduationCap,
  work: Briefcase,
  achievement: Trophy,
};

export function Experience() {
  return (
    <Section id="experience" className="relative">
      <SectionHeader
        title="Experience"
        subtitle="My professional journey and milestones"
        className="mb-16 md:mb-24"
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Glowing Vertical Line */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary opacity-30 md:-translate-x-1/2" />

        <div className="space-y-12 md:space-y-24">
          {timelineItems.map((item, index) => {
            const Icon = timelineIcons[item.type as keyof typeof timelineIcons] || Briefcase;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[20px] md:left-1/2 top-0 md:-translate-x-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#030712] border-2 border-primary z-10 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                  <Icon className="h-4 w-4 text-primary" />
                </div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 w-full md:w-[calc(50%-3rem)] ${isEven ? "md:mr-auto" : "md:ml-auto"}`}>
                  <div className="glass-card p-6 md:p-8 rounded-2xl hover:border-primary/30 transition-all duration-300 group">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-white/40 mb-4">
                      <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.startDate} – {item.endDate}
                      </span>
                      <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-lg text-secondary font-medium mt-1">{item.organization}</p>
                    
                    <p className="mt-4 text-white/60 leading-relaxed">
                      {item.description}
                    </p>

                    {item.highlights && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.highlights.map((highlight, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center rounded-lg bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-medium text-primary/80"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
