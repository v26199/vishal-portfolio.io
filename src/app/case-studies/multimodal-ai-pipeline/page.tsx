import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, CheckCircle, Smartphone, Volume2, Database, Shield } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "Case Study: Multimodal Voice AI Pipeline | Vishal Patel",
  description:
    "Explore how we built a real-time multimodal (voice + text) pipeline using Whisper, Llama3, and ElevenLabs. Latency optimized by 35% with sub-100ms Redis caching.",
  keywords: ["Voice AI Agent", "Llama3 Fine Tuning", "ElevenLabs Integration", "Whisper OCR Speech"],
};

export default function MultimodalCaseStudy() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground py-12">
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
            <Badge className="mb-4 bg-cyber-500/10 text-cyber-400 border-none">AI Agents & Voice</Badge>
            <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl leading-tight mb-6">
              Multimodal AI Pipeline (Voice + Text)
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Built a real-time speech-to-speech AI agent supporting English, Hindi, and Gujarati, processing 15,000+ daily sessions with sub-35s processing cycles and 35% latency reductions.
            </p>
          </div>

          {/* Metrics Spotlight */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-muted/50 py-8 mb-12">
            <div>
              <div className="text-3xl font-bold text-cyber-400">35%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Latency Reduced</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyber-400">15k+</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Daily Sessions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyber-400">20%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">SaaS ARR Growth</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyber-400">25%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Cloud Costs Cut</div>
            </div>
          </div>

          {/* STAR Sections */}
          <div className="space-y-10 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-cyber-400">The Situation</h2>
              <p className="text-muted-foreground leading-relaxed">
                Enterprise SaaS clients demanded next-generation customer engagement interfaces capable of handling voice sessions. The baseline pipeline (Speech-to-Text → LLM → Text-to-Speech) had massive latency spikes (exceeding 8 seconds), making interactive real-time phone conversations impossible.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-cyber-400">The Task</h2>
              <p className="text-muted-foreground leading-relaxed">
                Build a fault-tolerant, bilingual voice-agent pipeline supporting English and Hindi. The target was to reduce total end-to-end speech loop processing time to under 2.5 seconds, while keeping cloud compute costs flat.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-cyber-400">The Approach</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  I architected a containerized deployment on AWS EC2, optimizing the model flow step-by-step:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                  <li><strong>Fast Speech Parsing:</strong> Utilized OpenAI Whisper (large-v3 quantized via TensorRT-LLM) to perform speech transcription directly on GPU memory.</li>
                  <li><strong>LLM Inference Tuning:</strong> Deployed Llama3-8B fine-tuned using QLora. Implemented vLLM for high-throughput generation, using token streaming to begin TTS synthesis before the LLM finished generating.</li>
                  <li><strong>Caching Layer:</strong> Created a Redis cache containing common conversational answers, delivering sub-100ms response times for typical greetings and standard questions.</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-cyber-400">The Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold text-muted-foreground uppercase">Speed & Scaling</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-green-500" />
                      <span>35% latency reduction in speech response loop</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4 text-green-500" />
                      <span>15,000+ daily concurrent user sessions supported</span>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold text-muted-foreground uppercase">Infrastructure & Business</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span>25% server cost reduction via token streaming</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>20% increase in customer adoption of conversational features</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Architecture Box */}
          <div className="bg-muted/30 border border-muted/50 rounded-2xl p-6 md:p-8 mb-16">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-cyber-400" />
              Multimodal Stack Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div>
                <strong>STT Engine:</strong> Whisper large-v3 (TensorRT-LLM)
              </div>
              <div>
                <strong>LLM Generation:</strong> Llama3-8B / vLLM streaming
              </div>
              <div>
                <strong>TTS Engine:</strong> ElevenLabs / Custom WebSocket
              </div>
              <div>
                <strong>Session Cache:</strong> Redis Memory Store
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="rounded-2xl border border-cyber-500/20 bg-gradient-to-r from-cyber-950/20 to-ai-950/20 p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Interested in Real-time Voice Agents?</h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Let's design and deploy interactive speech or agent systems built to minimize latency and token usage.
            </p>
            <Button asChild className="bg-primary">
              <Link href="/contact?service=agents">
                Consult on Voice AI Agents
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
