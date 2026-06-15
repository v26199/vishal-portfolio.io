import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, ArrowRight, Brain, Cpu, Database, Settings, ShieldCheck, LineChart } from "lucide-react";

export const metadata: Metadata = {
  title: "Machine Learning & Computer Vision - Custom Deep Learning | Vishal Patel",
  description:
    "Deploy custom neural networks, computer vision pipelines, and deep learning models. Specializing in object detection, segmentations, NLP, and edge MLOps.",
  keywords: [
    "Machine Learning Engineering",
    "Computer Vision AI",
    "Deep Learning Models",
    "Object Detection AI",
    "PyTorch Developer",
    "MLOps Infrastructure",
    "TensorFlow Developer",
  ],
};

export default function MachineLearningEngineeringPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Service Hero */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-primary/5 via-transparent to-cyber-500/5 border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 text-left space-y-6">
                <Badge variant="outline" className="border-primary/30 text-primary">
                  Core ML Offering
                </Badge>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-none text-foreground">
                  Machine Learning & Computer Vision
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Deploy custom neural networks, computer vision pipelines, and deep learning models for intelligent feature extraction.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Button size="lg" asChild className="bg-primary rounded-full">
                    <Link href="/contact?service=ml-vision">Book ML Scoping Call</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="rounded-full">
                    <Link href="/case-studies/crop-disease-detection">View Vision Case Study</Link>
                  </Button>
                </div>
              </div>
              
              <div className="lg:col-span-5 relative group mx-auto lg:ml-auto">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary to-cyber-500 opacity-20 blur-lg group-hover:opacity-35 transition-opacity duration-300" />
                <img
                  src="/images/services/ml_vision.png"
                  alt="Machine Learning & Vision Illustration"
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
                <h2 className="text-3xl font-bold mb-6">Build Proprietary Intelligence Systems</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Pre-trained cloud APIs fail when processing proprietary sensor feeds, medical scans, satellite imagery, or custom security cameras. I build, fine-tune, and deploy custom **Deep Learning models** using PyTorch and TensorFlow that achieve state-of-the-art accuracy on your specific domain data.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  By compiling models into optimized runtimes (ONNX, TensorRT) and integrating Triton Inference Servers, I deliver sub-50ms model execution rates that minimize API costs and optimize GPU usage.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Brain className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-sm">Custom CNN & Transformer Architectures</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Cpu className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-sm">Real-Time Edge & GPU Inference Scaling</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Settings className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-sm">End-to-End MLOps & Model Evaluation Logs</span>
                  </div>
                </div>
              </div>

              {/* MLOps Pipeline Diagram */}
              <div className="bg-muted/30 border rounded-2xl p-6 shadow-lg">
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 text-center">Vision Inference Pipeline</h3>
                <div className="space-y-3">
                  {/* Step 1 */}
                  <div className="bg-background/80 border p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold">1. Sensor / Camera Feed Input</div>
                    <div className="text-[10px] text-muted-foreground">Video Stream / High-Res Images / Raw Signals</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs leading-none">↓</div>
                  {/* Step 2 */}
                  <div className="bg-background/80 border border-primary/20 p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold text-primary">2. Augmentation & Processing</div>
                    <div className="text-[10px] text-muted-foreground">Normalizations, resizing, cropping (OpenCV)</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs leading-none">↓</div>
                  {/* Step 3 */}
                  <div className="bg-background/80 border p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold">3. Optimized GPU Inference</div>
                    <div className="text-[10px] text-muted-foreground">Custom PyTorch Model / ONNX Runtime / TensorRT</div>
                  </div>
                  {/* Arrow */}
                  <div className="text-center text-muted-foreground text-xs leading-none">↓</div>
                  {/* Step 4 */}
                  <div className="bg-background/80 border p-2.5 rounded-lg text-center text-xs">
                    <div className="font-bold">4. Action & Alerts</div>
                    <div className="text-[10px] text-muted-foreground">Object Segment Mapping / Database Save / API Trigger</div>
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
                    <h4 className="font-bold text-lg text-primary flex items-center gap-2">
                      <Eye className="h-5 w-5 shrink-0" />
                      Computer Vision & OCR
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Deploy custom YOLO models, object trackers, semantic segmentations, and high-fidelity text extraction pipelines.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-primary flex items-center gap-2">
                      <Brain className="h-5 w-5 shrink-0" />
                      Deep Learning & NLP
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Train custom sentiment classifiers, named-entity recognition models, sequence-to-sequence models, and fine-tune open weights.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/10 border-none">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-primary flex items-center gap-2">
                      <Settings className="h-5 w-5 shrink-0" />
                      MLOps & GPU Scaling
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Containerize training tasks, configure autoscaling GPU instances, and log drift and model evaluations with MLflow.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Box */}
            <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 to-cyber-500/5 p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Build Your Custom ML Pipeline?</h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Let's evaluate your dataset sizes, processing limits, and latency rules to build a robust model scoping spec.
              </p>
              <Button asChild className="bg-primary">
                <Link href="/contact?service=ml-vision">
                  Consult on ML Engineering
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
