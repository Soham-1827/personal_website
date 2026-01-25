"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants";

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

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      <SectionHeader
        title="Get in Touch"
        subtitle="Have a project in mind or just want to chat? I'd love to hear from you."
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: Contact Info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="glass-card rounded-xl p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
              <Mail className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <p className="text-xs text-white/40 mb-0.5">Email</p>
              <a href={siteConfig.links.email} className="text-white hover:text-violet-400 transition-colors">
                soham@example.com
              </a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card rounded-xl p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
              <MapPin className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <p className="text-xs text-white/40 mb-0.5">Location</p>
              <p className="text-white">Pittsburgh, PA / Tempe, AZ</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-3">
            {[
              { href: siteConfig.links.github, icon: Github, label: "GitHub" },
              { href: siteConfig.links.linkedin, icon: Linkedin, label: "LinkedIn" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 glass-card rounded-xl px-4 py-3 text-white/60 hover:text-white transition-colors"
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-5"
        >
          <motion.div variants={itemVariants}>
            <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              placeholder="Your name"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              placeholder="your@email.com"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-2">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full resize-none rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              placeholder="Your message..."
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <Button type="submit" size="lg" className="w-full" isLoading={status === "loading"}>
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>
          </motion.div>

          {status === "success" && (
            <p className="text-center text-sm text-green-400">
              Message sent! I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-center text-sm text-red-400">
              Something went wrong. Please try again.
            </p>
          )}
        </motion.form>
      </div>
    </Section>
  );
}
