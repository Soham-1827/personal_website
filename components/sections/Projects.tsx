"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { projects, projectCategories } from "@/data/projects";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const featuredProject = projects.find((p) => p.featured && p.id === "ai-desktop-assistant");
  const otherProjects = filteredProjects.filter((p) => p.id !== featuredProject?.id);

  return (
    <Section id="projects">
      <SectionHeader
        title="Projects"
        subtitle="Selected work in AI/ML, data engineering, and full-stack development"
      />

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {projectCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeCategory === category.id
                ? "bg-violet-600 text-white"
                : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/5"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Featured Project */}
      {featuredProject && activeCategory === "all" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="glass-card rounded-2xl p-6 md:p-8 glow-hover">
            <div className="flex items-start justify-between gap-4 mb-4">
              <Tag variant="accent">Featured</Tag>
              <div className="flex gap-3">
                {featuredProject.github && (
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                )}
                {featuredProject.demo && (
                  <a
                    href={featuredProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>

            <h3 className="text-xl md:text-2xl font-medium text-white mb-2">
              {featuredProject.title}
            </h3>
            <p className="text-white/50 leading-relaxed mb-4 max-w-2xl">
              {featuredProject.longDescription || featuredProject.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {featuredProject.tags.map((tag) => (
                <Tag key={tag} variant="muted">{tag}</Tag>
              ))}
            </div>

            <div className="flex items-center gap-6 text-sm">
              <span className="text-white/40">
                <span className="text-cyan-400 font-medium">{"<"}200ms</span> latency
              </span>
              <span className="text-white/40">
                <span className="text-cyan-400 font-medium">95%</span> intent accuracy
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Project Grid */}
      <motion.div
        layout
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {(activeCategory === "all" ? otherProjects : filteredProjects).map((project) => (
            <motion.article
              key={project.id}
              layout
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="group glass-card rounded-2xl p-6 glow-hover flex flex-col h-full"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-white transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-white transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/20 group-hover:text-white/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-medium text-white mb-2 group-hover:text-violet-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed flex-1 mb-4">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <Tag key={tag} size="sm" variant="muted">{tag}</Tag>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
