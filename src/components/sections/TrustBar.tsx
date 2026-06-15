"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Brain, Database, Award } from "lucide-react";

export function TrustBar() {
  const credentials = [
    { text: "Google Cloud Partner/Developer", icon: Award },
    { text: "LangGraph Agent Specialist", icon: Brain },
    { text: "IBM Certified ML Professional", icon: Cpu },
    { text: "Enterprise RAG Expert", icon: Database },
    { text: "Production-ready MLOps", icon: ShieldCheck },
  ];

  return (
    <section className="bg-muted/10 py-10 border-b border-border/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col gap-6">
          {/* Label */}
          <p className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase text-center">
            Trusted Capabilities & Focus Areas
          </p>
          
          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
            {credentials.map((cred, index) => {
              const Icon = cred.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  className="flex flex-col sm:flex-row items-center gap-3 rounded-xl bg-muted/20 border border-border/20 px-4 py-3.5 hover:bg-muted/30 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(14,165,233,0.08)] group"
                >
                  <div className="p-2 rounded-lg bg-background/80 border border-border/20 group-hover:border-primary/30 transition-colors shrink-0">
                    <Icon className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-xs font-semibold text-foreground/90 text-center sm:text-left leading-tight">
                    {cred.text}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
