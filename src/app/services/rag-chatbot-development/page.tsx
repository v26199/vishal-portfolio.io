import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Server, Database, ArrowRight, ShieldCheck, Zap } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "RAG Chatbot Development - Enterprise Data Q&A | Vishal Patel",
  description:
    "Custom RAG chatbot development for enterprise knowledge bases. Sub-50ms retrieval, hybrid search (dense/sparse), Cohere reranking, and 92%+ accuracy.",
  keywords: [
    "RAG Chatbot Development",
    "Enterprise Q&A Chatbot",
    "Vector Database Integration",
    "LangChain Developer",
    "Qdrant Pinecone Consultant",
  ],
};

export default function RagChatbotPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Service Hero */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-ai-500/5 via-transparent to-cyber-500/5 border-b">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                Consulting Offering
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                RAG Chatbot Development
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Transform static company databases, PDFs, and API documentation into intelligent conversational systems that deliver accurate, verified answers.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact?service=rag">Book RAG Discovery Call</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/case-studies/immigration-rag-system">View RAG Case Study</Link>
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
                <h2 className="text-3xl font-bold mb-6">Smarter Data Retrieval</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Most generic GPT wrappers fail in production because they lack contextual relevance and experience hallucinations. I build custom <strong>Retrieval-Augmented Generation (RAG)</strong> systems that connect LLMs to your private data securely and accurately.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  By implementing hybrid keyword/semantic search, smart sliding-window chunking, metadata pre-filtering, and modern re-ranking steps, my pipelines achieve <strong>92%+ factual correctness</strong> with sub-50ms query latency.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-sm">Factual Grounding (No Hallucinations)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Database className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-sm">Real-time DB & Vector Index Syncing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-sm">Sub-50ms Retranslation and Cache Hits</span>
                  </div>
                </div>
              </div>

              {/* Mock Systems Architecture Diagram */}
              <div className="bg-muted/30 border rounded-2xl p-6 shadow-lg">
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 text-center">RAG System Architecture</h3>
                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="bg-background/80 border p-3.5 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 text-primary p-2 rounded-lg">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold">User Query</div>
                        <div className="text-[10px] text-muted-foreground">Natural Language Input</div>
                      </div>
                    </div>
                    <Badge variant="outline">Web SDK / API</Badge>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs font-semibold">↓</div>
                  {/* Step 2 */}
                  <div className="bg-background/80 border p-3.5 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 text-primary p-2 rounded-lg">
                        <Server className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold">Orchestration & Retrieval</div>
                        <div className="text-[10px] text-muted-foreground">Dense Embeddings + Hybrid Rerank</div>
                      </div>
                    </div>
                    <Badge variant="outline">LangChain / FastAPI</Badge>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs font-semibold">↓</div>
                  {/* Step 3 */}
                  <div className="bg-background/80 border p-3.5 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 text-primary p-2 rounded-lg">
                        <Database className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold">Knowledge Bases</div>
                        <div className="text-[10px] text-muted-foreground">Qdrant Vector DB / Pinecone</div>
                      </div>
                    </div>
                    <Badge variant="outline">Metadata Filters</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Detailed Deliverables */}
            <div className="mb-20">
              <h3 className="text-2xl font-bold mb-8 text-center">What is Included in RAG Development</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-primary">1. Data Ingestion</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Custom parser loaders for PDFs, HTML, Notion, Slack, SQL tables. Advanced sentence splitting and layout-aware chunking strategies.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-primary">2. Search Optimization</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Dense and sparse embeddings blending, cross-encoder re-ranking pipelines, evaluation testing to ensure correct source citation.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-primary">3. Deployment & APIs</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      FastAPI backends with streaming responses, conversation history storage in Redis memory database, AWS/GCP dockerized deployments.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Box */}
            <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-ai-950/20 to-cyber-950/20 p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Have an Enterprise RAG Use Case?</h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Let's discuss how we can securely index your private data and build a production-grade conversational pipeline.
              </p>
              <Button asChild>
                <Link href="/contact?service=rag">
                  Schedule an Architecture Session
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
