"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { TypeWriter } from "@/components/ui/TypeWriter";
import { siteConfig } from "@/lib/constants";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeInOut" } as any,
  },
};

export function Hero() {
  const roles = ["Full-Stack Developer", "ML Engineer", "Data Engineer"];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] bg-purple-500/10 rounded-full blur-[80px] animate-pulse-glow" />
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          {/* Status Badge */}
          <motion.div 
            variants={itemVariants} 
            className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-1.5 mb-8 backdrop-blur-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <span className="text-sm font-medium text-green-400 tracking-wide">Available for work</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={itemVariants} className="text-display mb-6">
            <span className="block text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-2">
              Soham <span className="gradient-text">Choulwar</span>
            </span>
            <span className="block text-2xl md:text-3xl lg:text-4xl font-medium text-white/60 h-[1.5em]">
              <TypeWriter texts={roles} speed={80} deleteSpeed={50} delayBetween={2000} />
            </span>
          </motion.h1>

          {/* Description */}
            <motion.p 
            variants={itemVariants} 
            className="mt-6 text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl mx-auto"
          >
            CS @ ASU · Researcher @ <span className="text-white/80 font-medium">CodeLab</span> · Ex-AI/ML Intern @ <span className="text-white/80 font-medium">Bayer</span>
            <br className="hidden md:block" />
            Building scalable AI systems & high-performance web apps.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button
              size="lg"
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto"
            >
              View Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto"
            >
              Get in Touch
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="mt-12 flex items-center gap-6">
            {[
              { href: siteConfig.links.github, icon: Github, label: "GitHub" },
              { href: siteConfig.links.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: siteConfig.links.email, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="text-white/40 hover:text-white transition-colors duration-300 transform hover:scale-110"
                aria-label={label}
              >
                <Icon className="h-6 w-6" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/10 flex items-start justify-center p-1.5 backdrop-blur-sm"
        >
          <div className="w-1 h-2 rounded-full bg-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
