"use client";

import { cn } from "@/lib/utils";
import { FadeIn } from "./FadeIn";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";
import type { TimelineItem } from "@/data/timeline";

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

const icons = {
  education: GraduationCap,
  work: Briefcase,
  achievement: Trophy,
};

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Vertical line */}
      <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-violet-600 via-indigo-600 to-violet-600 md:left-1/2 md:-translate-x-1/2" />

      <div className="space-y-12">
        {items.map((item, index) => {
          const Icon = icons[item.type];
          const isEven = index % 2 === 0;

          return (
            <FadeIn
              key={item.id}
              delay={index * 0.1}
              direction={isEven ? "left" : "right"}
            >
              <div
                className={cn(
                  "relative flex items-start gap-6 md:gap-8",
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Icon */}
                <div className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-white md:left-1/2 md:-translate-x-1/2">
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div
                  className={cn(
                    "ml-12 flex-1 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 md:ml-0",
                    isEven ? "md:mr-[calc(50%+2rem)]" : "md:ml-[calc(50%+2rem)]"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                    <span>
                      {item.startDate} - {item.endDate}
                    </span>
                    <span className="hidden sm:inline">•</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="text-violet-600 dark:text-violet-400">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                  {item.highlights && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );
}
