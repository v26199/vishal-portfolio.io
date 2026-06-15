import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, RefreshCw, GitFork, ArrowRight, CheckCircle2, Workflow, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Workflow Automation Services - Streamline Operations | Vishal Patel",
  description:
    "Automate repetitive tasks, CRM integration, email workflows, customer onboarding, and multi-agent systems with custom AI solutions.",
  keywords: [
    "AI Workflow Automation",
    "CRM Automation AI",
    "Email Automation AI",
    "Business Process Automation",
    "Multi-Agent Systems",
    "Zapier Alternative AI",
  ],
};

export default function AiWorkflowAutomationPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Service Hero */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-cyber-500/5 via-transparent to-ai-500/5 border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 text-left space-y-6">
                <Badge variant="outline" className="border-cyber/30 text-cyber-400">
                  High-Value Offering
                </Badge>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-none text-foreground">
                  AI Workflow Automation
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Automate repetitive tasks and streamline business operations with intelligent AI solutions.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Button size="lg" asChild className="bg-primary rounded-full">
                    <Link href="/contact?service=workflow">Book Automation Discovery Call</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="rounded-full">
                    <Link href="/case-studies">View Case Studies</Link>
                  </Button>
                </div>
              </div>
              
              <div className="lg:col-span-5 relative group mx-auto lg:ml-auto">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyber-500 to-ai-500 opacity-20 blur-lg group-hover:opacity-35 transition-opacity duration-300" />
                <img
                  src="/images/services/workflow_automation.png"
                  alt="AI Workflow Automation Illustration"
                  className="relative rounded-2xl border border-border/40 shadow-2xl max-w-sm w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Deep Dive & Architecture */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-3xl font-bold mb-6">Streamline Complex Business Processes</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Modern organizations waste countless hours transferring data between platforms, responding to routine emails, and qualifying leads. I build custom **AI Workflow Automation systems** that bridge your existing software stack and run intelligent, multi-step routines with minimal human oversight.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Using robust orchestration backends (FastAPI, Celery, and Python) and vector search engines, my pipelines can ingest unstructured inputs, categorize them, execute API requests on external platforms (CRMs, payment gateways), and update records automatically.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-cyber-400" />
                    <span className="font-semibold text-sm">State Management & Resilient Runs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <RefreshCw className="h-5 w-5 text-cyber-400" />
                    <span className="font-semibold text-sm">Human-in-the-Loop Verification</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Layers className="h-5 w-5 text-cyber-400" />
                    <span className="font-semibold text-sm">Custom API and DB Integrations</span>
                  </div>
                </div>
              </div>

              {/* Automation Diagram */}
              <div className="bg-muted/30 border rounded-2xl p-6 shadow-lg">
                <h3 className="text-sm font-bold uppercase tracking-wider text-cyber-400 mb-4 text-center">Automated Event Pipeline</h3>
                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="bg-background/80 border border-cyber-500/20 p-3.5 rounded-xl text-center">
                    <div className="text-xs font-bold text-cyber-400">1. Trigger Event</div>
                    <div className="text-[10px] text-muted-foreground">New Lead / Customer Email / API Webhook</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs font-bold">↓</div>
                  {/* Step 2 */}
                  <div className="bg-background/80 border p-3.5 rounded-xl text-center">
                    <div className="text-xs font-bold">2. AI Agent Classifier & Action Planner</div>
                    <div className="text-[10px] text-muted-foreground">Reads context & decides necessary API integrations</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs font-bold">↓</div>
                  {/* Step 3 */}
                  <div className="bg-background/80 border p-3.5 rounded-xl text-center">
                    <div className="text-xs font-bold">3. Multi-System Execution</div>
                    <div className="text-[10px] text-muted-foreground">Updates HubSpot/Salesforce, drafts Resend email, schedules task</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Offerings */}
            <div className="mb-20">
              <h3 className="text-2xl font-bold mb-8 text-center">Services Include</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-cyber-400 flex items-center gap-2">
                      <Workflow className="h-5 w-5 shrink-0" />
                      Workflow Automation
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      End-to-end background workers that connect databases, email clients, and web apps to replace slow, error-prone manual steps.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-cyber-400 flex items-center gap-2">
                      <Zap className="h-5 w-5 shrink-0" />
                      Booking & CRM
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      AI assistants that schedule appointments, qualify incoming leads, update contact properties, and trigger personalized campaigns.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-cyber-400 flex items-center gap-2">
                      <GitFork className="h-5 w-5 shrink-0" />
                      Multi-Agent Systems
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Orchestrate autonomous agent graphs using LangGraph, establishing human-in-the-loop approvals before final outputs are written.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Box */}
            <div className="rounded-2xl border border-cyber-500/20 bg-gradient-to-r from-cyber-950/20 to-ai-950/20 p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Automate Your Business Operations?</h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Let's schedule a 30-minute scoping call to map your current workflows and plan a secure, scalable AI automation pipeline.
              </p>
              <Button asChild className="bg-primary">
                <Link href="/contact?service=workflow">
                  Consult on AI Automation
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
