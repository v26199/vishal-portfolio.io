import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, GitFork, ArrowRight, Zap, RefreshCw, Layers } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "AI Agent Development - Multi-Agent Workflows | Vishal Patel",
  description:
    "Autonomous AI agents and multi-agent system development using LangGraph and CrewAI. Implement tool execution, state management, and supervisor node routing.",
  keywords: [
    "AI Agent Development",
    "LangGraph Developer",
    "Multi Agent Workflows",
    "Autonomous AI Agents",
    "CrewAI Expert",
  ],
};

export default function AiAgentsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Service Hero */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-cyber-500/5 via-transparent to-ai-500/5 border-b">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <Badge variant="outline" className="mb-4 border-cyber/30 text-cyber-400">
                Consulting Offering
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                AI Agent Development
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Orchestrate autonomous AI agents that can run loop iterations, call third-party APIs, read databases, and complete complex multi-step workflows.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" asChild className="bg-primary">
                  <Link href="/contact?service=agents">Book Agent Discovery Call</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/case-studies/multimodal-ai-pipeline">View Agent Case Study</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Dive & Architecture */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-3xl font-bold mb-6">From Chatbots to Agents</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  While chatbots answer queries, <strong>AI Agents</strong> perform actions. By utilizing state-of-the-art frameworks like LangGraph and CrewAI, I build systems capable of running complex loops, making decisions, calling external tools, and recovering from errors autonomously.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  I specialize in designing **Supervisor Orchestrations**, where a lead supervisor agent breaks down a task and routes work to specialized sub-agents (e.g., researcher, coder, validator). This dramatically reduces error rates and optimizes token costs.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <GitFork className="h-5 w-5 text-cyber-400" />
                    <span className="font-semibold text-sm">State Management & Persistence</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <RefreshCw className="h-5 w-5 text-cyber-400" />
                    <span className="font-semibold text-sm">Human-in-the-Loop Validation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Layers className="h-5 w-5 text-cyber-400" />
                    <span className="font-semibold text-sm">Custom API & Database Tool Integrations</span>
                  </div>
                </div>
              </div>

              {/* Agent Flow Diagram */}
              <div className="bg-muted/30 border rounded-2xl p-6 shadow-lg">
                <h3 className="text-sm font-bold uppercase tracking-wider text-cyber-400 mb-4 text-center">Multi-Agent Workflow</h3>
                <div className="space-y-4">
                  {/* Supervisor */}
                  <div className="bg-background/80 border border-cyber-500/20 p-3.5 rounded-xl text-center">
                    <div className="text-xs font-bold text-cyber-400">Supervisor Node</div>
                    <div className="text-[10px] text-muted-foreground">Planning & Task Delegation (GPT-4o/Claude)</div>
                  </div>
                  {/* Split Arrows */}
                  <div className="flex justify-around text-muted-foreground text-xs font-bold">
                    <span>↙</span>
                    <span>↓</span>
                    <span>↘</span>
                  </div>
                  {/* Sub agents */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-background/80 border p-2 rounded-lg text-center text-[10px]">
                      <div className="font-bold">Web Scraper</div>
                      <span className="text-muted-foreground">Search Tool</span>
                    </div>
                    <div className="bg-background/80 border p-2 rounded-lg text-center text-[10px]">
                      <div className="font-bold">SQL Exec</div>
                      <span className="text-muted-foreground">DB Reader</span>
                    </div>
                    <div className="bg-background/80 border p-2 rounded-lg text-center text-[10px]">
                      <div className="font-bold">Data Analyst</div>
                      <span className="text-muted-foreground">Aggregation</span>
                    </div>
                  </div>
                  {/* Arrow up */}
                  <div className="text-center text-muted-foreground text-xs font-semibold">↑ (Validation Loop)</div>
                  {/* Output */}
                  <div className="bg-background/80 border p-3 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bot className="h-4 w-4 text-cyber-400" />
                      <span className="text-xs font-bold">Validated Output</span>
                    </div>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-none text-[10px]">Approved</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Agent Core Features */}
            <div className="mb-20">
              <h3 className="text-2xl font-bold mb-8 text-center">Key Features of Agentic Architectures</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-cyber-400">1. Stateful Planning</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Maintains state checkpoints in PostgreSQL or Redis. Allows agents to resume tasks after interrupts, ensuring reliable long-running tasks.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-cyber-400">2. Tool Execution</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Custom Python-based toolsets that let LLMs interact with APIs, perform calculations, run code in sandboxed environments, and scrape web data.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-cyber-400">3. Cost Optimization</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Strategic model switching (e.g. routing simple sub-tasks to faster/cheaper models while reserving Claude 3.5 Sonnet for supervisor decisions).
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Box */}
            <div className="rounded-2xl border border-cyber-500/20 bg-gradient-to-r from-cyber-950/20 to-ai-950/20 p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Interested in Agentic Workflows?</h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Let's scope out your workflow bottlenecks and build autonomous AI agents to automate your manual processes.
              </p>
              <Button asChild className="bg-primary">
                <Link href="/contact?service=agents">
                  Consult on AI Agents
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
