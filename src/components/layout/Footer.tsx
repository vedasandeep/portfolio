import { siteConfig } from "@/data/siteConfig";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="section-container flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="font-mono text-xs text-text-muted">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          {[
            { href: siteConfig.socials.github, icon: Github, label: "GitHub" },
            { href: siteConfig.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: siteConfig.socials.twitter, icon: Twitter, label: "Twitter" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted transition-all duration-200 hover:text-text-primary hover:scale-110"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
