"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Bot, FileText, Sparkles, ArrowRight } from "lucide-react" // Icons fixed;

const services = [
  {
    id: "rag-chatbot-development",
    icon: MessageSquare,
    title: "RAG Chatbot Development",
    description: "Enterprise Q&A engines connected to private databases with context retrieval, metadata filters, and sub-50ms query times.",
    tech: ["LangChain", "Pinecone", "Qdrant", "FastAPI"],
    color: "from-ai-500/10 to-primary/10 border-ai-500/20 text-ai-400",
  },
  {
    id: "ai-agent-development",
    icon: Bot,
    title: "AI Agent Development",
    description: "Autonomous multi-agent systems designed using LangGraph and CrewAI for supervisor routing and complex, stateful workflows.",
    tech: ["LangGraph", "CrewAI", "Redis", "Docker"],
    color: "from-cyber-500/10 to-emerald-500/10 border-cyber-500/20 text-cyber-400",
  },
  {
    id: "document-ai-automation",
    icon: FileText,
    title: "Document AI Automation",
    description: "Automated text/image parsing and metadata extraction from complex legal, financial, and product PDF documentation.",
    tech: ["PyPDF", "Unstructured", "Celery", "GCP"],
    color: "from-blue-500/10 to-indigo-500/10 border-blue-500/20 text-blue-400",
  },
  {
    id: "custom-ai-development",
    icon: Sparkles,
    title: "Custom AI Software Development",
    description: "Build and deploy scalable, production-ready AI applications tailored to your business needs, including custom LLMs, RAG systems, and agent integrations.",
    tech: ["Next.js", "FastAPI", "Docker", "AWS/GCP"],
    color: "from-purple-500/10 to-pink-500/10 border-purple-500/20 text-purple-400",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-20 bg-background border-b" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            AI Engineering & Consulting Services
          </h2>
          <p className="text-lg text-muted-foreground">
            I architect and deploy end-to-end Generative AI products designed for scale, performance, and business value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`h-full flex flex-col border bg-gradient-to-br ${service.color} hover:shadow-[0_0_25px_rgba(0,0,0,0.3)] transition-all duration-300 group`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 rounded-xl bg-background/80 border group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-2xl font-bold tracking-tight">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base text-muted-foreground/90 leading-relaxed min-h-[72px]">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between pt-0">
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {service.tech.map((t) => (
                           <span
                             key={t}
                             className="inline-flex items-center rounded-full bg-background/60 border border-muted/50 px-2.5 py-0.5 text-xs font-semibold"
                           >
                             {t}
                           </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Button variant="ghost" size="sm" asChild className="group-hover:text-primary transition-colors p-0 hover:bg-transparent">
                        <Link href={`/services/${service.id}`}>
                          Learn more details
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <Link href="/services">View All Consulting Offerings</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
