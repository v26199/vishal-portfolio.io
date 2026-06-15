import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Database, ArrowRight, CheckCircle, Split, Shield } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "Document AI Automation - Intelligent Extraction | Vishal Patel",
  description:
    "Automate document parsing, text extraction, and information categorization from complex PDFs, Excel sheets, and images using advanced LLMs and OCR.",
  keywords: [
    "Document AI Automation",
    "Intelligent PDF Parsing",
    "Information Extraction AI",
    "Unstructured Data Parser",
    "FastAPI Celery GCP",
  ],
};

export default function DocumentAiPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Service Hero */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-blue-500/5 via-transparent to-ai-500/5 border-b">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <Badge variant="outline" className="mb-4 border-blue-500/30 text-blue-400">
                Consulting Offering
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                Document AI Automation
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Extract high-fidelity structured data, classify segments, and automate workflows from multi-page PDFs, financial statements, and complex reports.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact?service=docai">Book Document AI Discovery Call</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/case-studies/immigration-rag-system">View Parser Case Study</Link>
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
                <h2 className="text-3xl font-bold mb-6">Extract Value from Unstructured Files</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Over 80% of enterprise data is trapped in unstructured documents like PDFs, invoices, legal contracts, and scanned images. I build custom **Document AI pipelines** that extract and structure this information into clean JSON models ready for database storage.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  By utilizing state-of-the-art OCR tools, layout-aware PDF parsers (like Unstructured or PyPDF), and fine-tuned LLMs, my extraction systems handle complex formats, multi-column articles, and nested table structures with **95%+ precision**.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-400" />
                    <span className="font-semibold text-sm">Layout-aware Table & Text Extraction</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Split className="h-5 w-5 text-blue-400" />
                    <span className="font-semibold text-sm">Parallel Queuing for High-Volume Loads</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-blue-400" />
                    <span className="font-semibold text-sm">Secure, PII-Compliant Processing</span>
                  </div>
                </div>
              </div>

              {/* Document Pipeline Diagram */}
              <div className="bg-muted/30 border rounded-2xl p-6 shadow-lg">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-400 mb-4 text-center">Document AI Pipeline</h3>
                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="bg-background/80 border p-3 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-blue-400">1. Document Input</div>
                      <div className="text-[10px] text-muted-foreground">Invoices, Reports, Contracts</div>
                    </div>
                    <Badge variant="outline">PDF / JPG / PNG</Badge>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs font-semibold">↓</div>
                  {/* Step 2 */}
                  <div className="bg-background/80 border p-3 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-blue-400">2. Layout & Table Parser</div>
                      <div className="text-[10px] text-muted-foreground">OCR + Layout-Aware Segmentation</div>
                    </div>
                    <Badge variant="outline">Unstructured</Badge>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs font-semibold">↓</div>
                  {/* Step 3 */}
                  <div className="bg-background/80 border p-3 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-blue-400">3. Information Extraction</div>
                      <div className="text-[10px] text-muted-foreground">JSON Schema Validation</div>
                    </div>
                    <Badge variant="outline">LLM / JSON Schema</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Document Core Features */}
            <div className="mb-20">
              <h3 className="text-2xl font-bold mb-8 text-center">How Document AI Optimizes Operations</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-blue-400">1. Semantic Tagging</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Automatically categorize documents (e.g. classifying user inputs as complaints, invoices, feedback, or contracts) and route them to downstream queues.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-blue-400">2. Structured Schema</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Converts text outputs into strict, validated JSON objects matching your relational SQL schemas, eliminating manual copy-pasting.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-blue-400">3. High Performance</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Built using distributed task workers (Celery) or serverless cloud runners (GCP Cloud Run) to parse thousands of document pages concurrently.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Box */}
            <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-950/20 to-ai-950/20 p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Want to Automate Document Parsing?</h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Let's evaluate your document formats and design an intelligent extraction pipeline to automate your team's administrative workload.
              </p>
              <Button asChild>
                <Link href="/contact?service=docai">
                  Book a Scoping Call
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
