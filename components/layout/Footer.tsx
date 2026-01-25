"use client";

import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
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
    <footer className="border-t border-white/5">
      <Container className="py-12">
        {/* Back to top */}
        <div className="flex justify-center mb-8">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 text-sm text-white/40 hover:text-white transition-colors"
          >
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
            Back to top
          </button>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Logo & Copyright */}
          <div className="text-center sm:text-left">
            <p className="text-sm text-white/40">
              &copy; {new Date().getFullYear()} Soham Choulwar
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-1">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="p-2.5 text-white/30 hover:text-white transition-colors"
                aria-label={link.name}
              >
                <link.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Built with */}
        <div className="mt-8 text-center text-xs text-white/20">
          Built with Next.js & Tailwind CSS
        </div>
      </Container>
    </footer>
  );
}
