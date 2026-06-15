import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Trophy, TrendingUp, Cpu } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "AI Case Studies - LLM & ML Business Solutions | Vishal Patel",
  description:
    "Explore business case studies on RAG chatbot development, multi-agent pipelines, and computer vision systems that drove revenue and latency optimizations.",
  keywords: [
    "AI Case Studies",
    "RAG Chatbot Outcomes",
    "Agentic Workflow Case Study",
    "Machine Learning Enterprise Solutions",
  ],
};

const caseStudies = [
  {
    id: "immigration-rag-system",
    title: "Enterprise RAG System for Immigration Firm",
    description: "Automating complex legal document analysis and query responses for 500+ daily cases across 25 countries.",
    metricValue: "$1.2M",
    metricLabel: "Revenue Impact",
    icon: TrendingUp,
    badge: "RAG & LLM Integration",
    slug: "immigration-rag-system",
  },
  {
    id: "multimodal-ai-pipeline",
    title: "Multimodal Voice + Text AI Agent Pipeline",
    description: "Architecting a Docker-based OpenAI Whisper, Llama3, and ElevenLabs voice-agent pipeline with Redis state caches.",
    metricValue: "35%",
    metricLabel: "Latency Reduced",
    icon: Trophy,
    badge: "AI Agents & Voice",
    slug: "multimodal-ai-pipeline",
  },
  {
    id: "crop-disease-detection",
    title: "Crop Disease Detection & Satellite Imagery",
    description: "Developing CNN health analysis models (VGG16 + ResNet50) running PySpark to parse 20TB+ of farming imagery.",
    metricValue: "95%",
    metricLabel: "Detection Accuracy",
    icon: Cpu,
    badge: "Computer Vision",
    slug: "crop-disease-detection",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Case Studies Hero */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-ai-500/5 via-transparent to-cyber-500/5 border-b">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                AI Business Case Studies
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Detailed breakdowns of engineering workflows, technical architecture, and actual business outcomes delivered for clients.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {caseStudies.map((cs) => {
                const Icon = cs.icon;
                return (
                  <Card key={cs.id} className="flex flex-col border border-muted/50 bg-background/50 hover:border-primary/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] group">
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start gap-2 mb-3">
                        <Badge variant="outline" className="border-primary/20 text-primary">
                          {cs.badge}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                        {cs.title}
                      </CardTitle>
                      <CardDescription className="text-sm text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                        {cs.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between pt-0">
                      <div className="bg-muted/30 border border-muted/50 rounded-xl p-4 my-4 flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">{cs.metricValue}</div>
                          <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{cs.metricLabel}</div>
                        </div>
                      </div>

                      <Button variant="ghost" size="sm" asChild className="p-0 hover:bg-transparent group-hover:text-primary transition-colors justify-start mt-4">
                        <Link href={`/case-studies/${cs.slug}`}>
                          Read Deep Dive Case Study
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
