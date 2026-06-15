import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, ArrowRight, Code2, Database, ShieldAlert, Sparkles, Cloud, Network } from "lucide-react";

export const metadata: Metadata = {
  title: "Custom AI Software Development - Production-Ready Apps | Vishal Patel",
  description:
    "Build scalable, production-ready AI applications tailored to your business needs, including custom LLMs, RAG platforms, and agents.",
  keywords: [
    "Custom AI Development",
    "Generative AI Applications",
    "Enterprise RAG Systems",
    "AI API Integration",
    "Next.js AI Development",
    "AI SaaS Builder",
  ],
};

export default function CustomAiDevelopmentPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Service Hero */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-blue-500/5 via-transparent to-ai-500/5 border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 text-left space-y-6">
                <Badge variant="outline" className="border-blue-500/30 text-blue-400">
                  Premium Offering
                </Badge>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-none text-foreground">
                  Custom AI Software Dev
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Build scalable, production-ready AI applications tailored to your business needs.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Button size="lg" asChild className="bg-primary rounded-full">
                    <Link href="/contact?service=custom">Book Development Scoping Call</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="rounded-full">
                    <Link href="/case-studies">View Case Studies</Link>
                  </Button>
                </div>
              </div>
              
              <div className="lg:col-span-5 relative group mx-auto lg:ml-auto">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-ai-500 opacity-20 blur-lg group-hover:opacity-35 transition-opacity duration-300" />
                <img
                  src="/images/services/custom_ai_dev.png"
                  alt="Custom AI Development Illustration"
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
                <h2 className="text-3xl font-bold mb-6">Tailored AI Systems Without Vendor Lock-In</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Off-the-shelf AI tools often fall short when handling complex business logics, proprietary data formats, or strict data privacy compliance. I build custom, end-to-end **AI Applications** designed from the ground up to support your specific business needs and scale efficiently.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Whether you need a high-performance RAG pipeline, a custom-tuned LLM interface, or a full-stack SaaS platform, I deliver clean, modular, and containerized codebases that you completely own, running on your choice of cloud provider (AWS, GCP, Azure).
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Database className="h-5 w-5 text-blue-400" />
                    <span className="font-semibold text-sm">Advanced RAG & Vector Databases</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Cloud className="h-5 w-5 text-blue-400" />
                    <span className="font-semibold text-sm">Serverless Auto-Scaling Container Infra</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Network className="h-5 w-5 text-blue-400" />
                    <span className="font-semibold text-sm">Secure APIs & Robust Middlewares</span>
                  </div>
                </div>
              </div>

              {/* Architecture Diagram */}
              <div className="bg-muted/30 border rounded-2xl p-6 shadow-lg">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-400 mb-4 text-center">Full-Stack AI Architecture</h3>
                <div className="space-y-3">
                  {/* Layer 1 */}
                  <div className="bg-background/80 border p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold">1. Frontend Client</div>
                    <div className="text-[10px] text-muted-foreground">Next.js / TypeScript / Tailwind CSS</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs leading-none">↓</div>
                  {/* Layer 2 */}
                  <div className="bg-background/80 border border-blue-500/20 p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold text-blue-400">2. Secure API Gateway</div>
                    <div className="text-[10px] text-muted-foreground">FastAPI (Python) / JWT / Rate Limiting</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs leading-none">↓</div>
                  {/* Layer 3 */}
                  <div className="bg-background/80 border p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold">3. AI Orchestration Engine</div>
                    <div className="text-[10px] text-muted-foreground">LangChain / LlamaIndex / Qdrant / OpenAI / Claude</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs leading-none">↓</div>
                  {/* Layer 4 */}
                  <div className="bg-background/80 border p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold">4. Cloud Runtime</div>
                    <div className="text-[10px] text-muted-foreground">Docker Containers / AWS ECS / GCP Cloud Run</div>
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
                    <h4 className="font-bold text-lg text-blue-400 flex items-center gap-2">
                      <Code2 className="h-5 w-5 shrink-0" />
                      Generative AI Apps
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Custom chat interfaces, content editors, creative media pipelines, and predictive dashboards built using modern Next.js structures.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-blue-400 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 shrink-0" />
                      Enterprise RAG
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Vector search engines hooked up to your PDFs, spreadsheets, and internal SQL databases for highly accurate, context-rich query responses.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-blue-400 flex items-center gap-2">
                      <Cpu className="h-5 w-5 shrink-0" />
                      API & Deployments
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Secure backend route deployment, auto-scaling docker configurations, third-party integrations, and robust error fallback flows.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Box */}
            <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-950/20 to-ai-950/20 p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Have a Custom AI Project in Mind?</h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Let's scope out your requirements and design a robust technical specification plan for your production-ready AI solution.
              </p>
              <Button asChild className="bg-primary">
                <Link href="/contact?service=custom">
                  Consult on Custom AI Dev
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
