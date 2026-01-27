"use client";

import { Github, Linkedin, Twitter, Mail, ArrowUp, Heart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/constants";

const socialLinks = [
  { name: "GitHub", href: siteConfig.links.github, icon: Github },
  { name: "LinkedIn", href: siteConfig.links.linkedin, icon: Linkedin },
  { name: "Twitter", href: siteConfig.links.twitter, icon: Twitter },
  { name: "Email", href: siteConfig.links.email, icon: Mail },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 bg-[#030712] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />
      
      <Container className="py-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Soham Choulwar</h3>
            <p className="text-sm text-white/40">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="p-3 rounded-full bg-white/5 text-white/40 hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300"
                aria-label={link.name}
              >
                <link.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all"
            suppressHydrationWarning
          >
            Back to top
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Built with */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-center gap-2 text-sm text-white/30">
          <span>Built with Next.js & Tailwind CSS</span>
          <span className="hidden md:inline">•</span>
          <span className="flex items-center gap-1.5">
            Crafted with <Heart className="h-3.5 w-3.5 text-red-500/50 fill-red-500/20" /> by Soham
          </span>
        </div>
      </Container>
    </footer>
  );
}
