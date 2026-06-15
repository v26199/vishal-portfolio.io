"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Calendar } from "lucide-react" // Icons fixed;

export function ContactCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-ai-950/20 via-background to-cyber-950/20 border-b">
      {/* Visual background details */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px] animate-pulse" />

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-primary/20 bg-background/50 backdrop-blur-sm p-8 md:p-16 shadow-[0_0_50px_rgba(14,165,233,0.08)]"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
              Ready to Accelerate Your AI Roadmaps?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Whether you need to build custom LLM agents, implement production RAG pipelines, or automate document workflows, I can help design and build scalable, secure AI systems.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                <Link href="/contact">
                  Start a Project Inquiry
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-ai-500/30 hover:bg-ai-950/20">
                <a href="mailto:vishalnextai@gmail.com?subject=AI Consulting Inquiry">
                  <Mail className="mr-2 h-4 w-4 text-ai-400" />
                  Direct Email
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-cyber-500/30 hover:bg-cyber-950/20">
                <a href="mailto:vishalnextai@gmail.com?subject=Discovery Call Request">
                  <Calendar className="mr-2 h-4 w-4 text-cyber-400" />
                  Schedule Discovery Call
                </a>
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-2xl mx-auto border-t border-muted/50 pt-8 text-sm text-muted-foreground">
              <div>
                <strong>Location:</strong> Toronto, Canada (Remote Global)
              </div>
              <div>
                <strong>Reply Time:</strong> Within 24 Business Hours
              </div>
              <div>
                <strong>Availability:</strong> Open for Projects / Roles
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
