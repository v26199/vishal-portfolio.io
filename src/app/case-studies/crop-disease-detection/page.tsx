import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, ShieldAlert, Zap, TrendingUp, Cpu } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "Case Study: Crop Disease Detection CNN | Vishal Patel",
  description:
    "Explore how we built a computer vision crop health monitoring system using VGG16, ResNet50, and PySpark, optimizing detection accuracy to 95%.",
  keywords: ["Computer Vision Case Study", "PyTorch Crop Detection", "CNN ResNet50 VGG16", "PySpark Image Processing"],
};

export default function CropDiseaseCaseStudy() {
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
            <Badge className="mb-4 bg-emerald-500/10 text-emerald-400 border-none">Computer Vision & CNNs</Badge>
            <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl leading-tight mb-6">
              Crop Disease Detection & Satellite Imagery
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Developed an AI system that reduced agricultural crop loss from 30% to 12% across 100,000+ acres by parsing 20TB+ of imagery using ResNet and PySpark.
            </p>
          </div>

          {/* Metrics Spotlight */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-muted/50 py-8 mb-12">
            <div>
              <div className="text-3xl font-bold text-emerald-400">95%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Detection Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-400">18%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Crop Loss Prevented</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-400">40%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Faster Processing</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-400">16%</div>
              <div className="text-xs text-muted-foreground uppercase mt-1">Client ARR Growth</div>
            </div>
          </div>

          {/* STAR Sections */}
          <div className="space-y-10 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-emerald-400">The Situation</h2>
              <p className="text-muted-foreground leading-relaxed">
                In agricultural operations across 100,000+ acres, delayed detection of rust diseases, blight, and pest infestations led to a **30% annual crop loss**. The data engineering team was overwhelmed by **20TB+ of high-resolution satellite and drone imagery** that could not be processed in real-time.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-emerald-400">The Task</h2>
              <p className="text-muted-foreground leading-relaxed">
                Create a distributed image processing and deep learning classification system capable of analyzing field segments in real-time with at least **93% precision** to notify farmers of outbreaks.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-emerald-400">The Approach</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  I designed and implemented a hybrid Convolutional Neural Network (CNN) model leveraging distributed computing and model compiler optimizations:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                  <li><strong>Hybrid Deep Learning Model:</strong> Built an ensemble model combining VGG16 and ResNet50 in PyTorch. The model was trained to detect fine-grain patterns of crop distress.</li>
                  <li><strong>Distributed Data Pipeline:</strong> Structured a PySpark pipeline running on AWS EMR to load, pre-process, and segment 20TB+ of GeoTIFF files into manageable image patches.</li>
                  <li><strong>TensorRT Acceleration:</strong> Compiled the final PyTorch models with NVIDIA TensorRT, enabling **5x faster inference speeds** on AWS EC2 G4 instances.</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-emerald-400">The Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold text-muted-foreground uppercase">Precision & Scale</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>95% classification accuracy (up from 88% baseline)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-green-500" />
                      <span>40% faster batch parsing times using PySpark</span>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold text-muted-foreground uppercase">Yield & Financials</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-green-500" />
                      <span>Reduced average crop loss from 30% to 12%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span>16% annual revenue growth reported by agricultural clients</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Architecture Box */}
          <div className="bg-muted/30 border border-muted/50 rounded-2xl p-6 md:p-8 mb-16">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-emerald-400" />
              Computer Vision Stack Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div>
                <strong>DL Framework:</strong> PyTorch (VGG16 & ResNet50)
              </div>
              <div>
                <strong>Inference Optimization:</strong> NVIDIA TensorRT / FP16 Quantization
              </div>
              <div>
                <strong>Data Processing:</strong> PySpark on AWS EMR
              </div>
              <div>
                <strong>Deployment:</strong> Docker containers / AWS ECS
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-950/20 to-ai-950/20 p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Need Computer Vision Expertise?</h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Whether you need object detection, image classification, or distributed model training pipelines, let's connect.
            </p>
            <Button asChild>
              <Link href="/contact?service=cv">
                Discuss Vision AI Projects
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
