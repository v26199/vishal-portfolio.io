import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, TrendingUp, CheckCircle, Clock, Database, Server } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "Case Study: Enterprise RAG System | Vishal Patel",
  description:
    "Explore how we built a production RAG system with Llama2-7B and Pinecone that automated document analysis and saved an immigration firm 30% in response latency.",
  keywords: ["RAG Case Study", "Llama2 Pinecone Integration", "Legal Document AI", "ML Engineering Case Study"],
};

export default function ImmigrationRagCaseStudy() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background text-foreground py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back button */}
          <Button variant="ghost" size="sm" asChild className="mb-8 hover:bg-muted">
            <Link href="/case-studies" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Case Studies
            </Link>
          </Button>

          {/* Hero */}
          <div className="mb-12">
            <Badge className="mb-4">RAG & Vector Databases</Badge>
            <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl leading-tight mb-6">
              Enterprise RAG System for Immigration Law Firm
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Drove $1.2M in annual revenue growth and automated legal research workflows by building a secure document Q&A pipeline using LangChain, Pinecone, and compressed Llama2 models.
            </p>
          </div>

          {/* Metrics Spotlight */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-muted/50 py-8 mb-12">
            <div>
              <div className="text-3xl font-bold text-primary">$1.2M</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Client Revenue Growth</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">92%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Factual Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">40%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Latency Reduced</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Daily Ingestion queries</div>
            </div>
          </div>

          {/* STAR Sections */}
          <div className="space-y-10 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary">The Situation</h2>
              <p className="text-muted-foreground leading-relaxed">
                An immigration law firm was facing severe query bottlenecks, resulting in a **40% delay in response times**. The firm handled over **500 complex cases daily** across 25 different countries. Legal assistants spent hours manually searching through thousands of pages of international immigration policies and local regulations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary">The Task</h2>
              <p className="text-muted-foreground leading-relaxed">
                Architect and deploy a secure, enterprise-grade AI question-answering system. The requirements were a minimum of **90% accuracy** on legal policy retrievals, response generation in less than 3 seconds, and strict compliance so client records did not leak online.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary">The Approach</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  I architected a production-ready **Retrieval-Augmented Generation (RAG)** pipeline leveraging AWS SageMaker, LangChain, and Pinecone vector database:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                  <li><strong>Quantization & Optimization:</strong> Quantized Llama2-7B using GPTQ to allow deployment on highly cost-efficient single-GPU instances, decreasing infrastructure costs.</li>
                  <li><strong>Semantic Indexing:</strong> Processed legal PDFs using layout-aware chunking and loaded dense embeddings into Pinecone database, utilizing metadata filtering based on the country of origin.</li>
                  <li><strong>Precision Retrieval:</strong> Configured hybrid keyword and vector semantic search and added a cross-encoder re-ranking stage to prioritize the top 3 most relevant paragraphs.</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary">The Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold text-muted-foreground uppercase">Operations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-green-500" />
                      <span>40% faster document processing times</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>92% factual correctness verified by legal editors</span>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold text-muted-foreground uppercase">Financial Impact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span>$1.2M growth in firm billings</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Server className="h-4 w-4 text-green-500" />
                      <span>20% improvement in Client Satisfaction (CSAT) scores</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Architecture Box */}
          <div className="bg-muted/30 border border-muted/50 rounded-2xl p-6 md:p-8 mb-16">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              Technical Stack Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div>
                <strong>LLM Base:</strong> Llama2-7B (Quantized) / GPT-3.5 fallback
              </div>
              <div>
                <strong>Vector DB:</strong> Pinecone (Enterprise Index)
              </div>
              <div>
                <strong>Orchestration:</strong> LangChain v0.2 + FastAPI
              </div>
              <div>
                <strong>Cloud MLOps:</strong> AWS SageMaker / Docker
              </div>
            </div>
          </div>

          {/* Book Session CTA */}
          <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-ai-950/20 to-cyber-950/20 p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Want to build something similar?</h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Schedule a 30-minute system design consult to discuss your enterprise retrieval or RAG requirements.
            </p>
            <Button asChild>
              <Link href="/contact?service=rag">
                Book a RAG Consulting Session
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
