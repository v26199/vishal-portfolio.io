import Link from "next/link";
import { Mail, ExternalLink, Phone, MapPin } from "lucide-react";

const footerNavigation = {
  main: [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "RAG Chatbot Development", href: "/services/rag-chatbot-development" },
    { name: "AI Agent Development", href: "/services/ai-agent-development" },
    { name: "AI Workflow Automation", href: "/services/ai-workflow-automation" },
    { name: "Document AI Automation", href: "/services/document-ai-automation" },
    { name: "Custom AI Software Dev", href: "/services/custom-ai-development" },
    { name: "ML & Computer Vision", href: "/services/machine-learning-engineering" },
  ],
  social: [
    {
      name: "GitHub",
      href: "https://github.com/v26199",
      icon: ExternalLink,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/vishal-patel-a3356513b/",
      icon: ExternalLink,
    },
    {
      name: "Email",
      href: "mailto:vishubpatel4@gmail.com",
      icon: Mail,
    },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border/10 bg-background/40 backdrop-blur-md overflow-hidden">
      {/* Decorative top border gradient line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      {/* Ambient background glow bubbles */}
      <div className="absolute bottom-0 right-[-100px] -z-10 h-64 w-64 rounded-full bg-primary/5 dark:bg-primary/2 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-100px] -z-10 h-64 w-64 rounded-full bg-cyber-500/5 dark:bg-cyber-500/2 blur-[80px] pointer-events-none" />

      <div className="container mx-auto py-16 px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand & Availability */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-cyber-500 bg-clip-text text-transparent">
              Vishal Patel
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              AI/ML Engineer specializing in LLMs, RAG Systems, and autonomous AI Agents.
            </p>
            
            {/* Pulsing Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open for Projects / Roles
            </div>

            {/* Social handles */}
            <div className="flex space-x-3 pt-2">
              {footerNavigation.social.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-background/50 border border-border/40 hover:border-primary/50 text-muted-foreground hover:text-primary hover:shadow-[0_0_15px_rgba(14,165,233,0.15)] transition-all duration-300"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground/80">Navigation</h4>
            <ul className="space-y-3">
              {footerNavigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs text-muted-foreground hover:text-primary transition-all duration-300 flex items-center group/link"
                  >
                    <span className="group-hover/link:translate-x-1.5 transition-transform duration-300">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground/80">Services</h4>
            <ul className="space-y-3">
              {footerNavigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs text-muted-foreground hover:text-primary transition-all duration-300 flex items-center group/link"
                  >
                    <span className="group-hover/link:translate-x-1.5 transition-transform duration-300">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground/80">Contact Details</h4>
            <ul className="space-y-3.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a href="mailto:vishalnextai@gmail.com" className="hover:text-primary transition-colors">
                  vishalnextai@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a href="tel:+16475515083" className="hover:text-primary transition-colors">
                  +1 (647) 551-5083
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Toronto, Canada</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 border-t border-border/10 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-center sm:text-left text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} Vishal Patel. All rights reserved.
          </p>
          <p className="text-center sm:text-right text-[11px] text-muted-foreground/60">
            Designed & Engineered with Next.js & React Three Fiber
          </p>
        </div>
      </div>
    </footer>
  );
}
