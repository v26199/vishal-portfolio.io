import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Globe, ArrowLeft } from "lucide-react";
import { PrintButton } from "@/components/ui/print-button";
import { experiences } from "@/lib/data/experience";

export const metadata: Metadata = {
  title: "Resume - Vishal Patel | AI/ML Engineer",
  description:
    "Vishal Patel's professional resume. AI/ML Engineer specializing in LLMs, RAG Pipelines, AI Agents, and scalable production NLP/CV architectures.",
  keywords: ["Vishal Patel Resume", "AI Engineer CV", "Machine Learning Resume", "Toronto AI Engineer"],
};

export default function ResumePage() {
  return (
    <>
      {/* Hide header and footer when printing */}
      <div className="print:hidden">
        <Header />
      </div>

      <main className="min-h-screen bg-transparent text-foreground py-12 print:py-0 print:bg-white print:text-black">
        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Controls Bar */}
          <div className="flex justify-between items-center mb-8 print:hidden">
            <Button variant="ghost" size="sm" asChild className="hover:bg-muted">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Portfolio
              </Link>
            </Button>
            <PrintButton />
          </div>

          {/* Printable Resume Document Container */}
          <div className="bg-card border border-muted/50 rounded-2xl p-8 md:p-12 shadow-xl print:shadow-none print:border-none print:p-0 print:rounded-none">
            
            {/* Document Header */}
            <div className="border-b pb-6 mb-8 flex flex-col items-center text-center gap-4">
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight text-foreground print:text-black">Vishal Patel</h1>
                <p className="text-lg font-semibold text-primary mt-1 print:text-black uppercase tracking-wider">
                  Senior AI/ML Engineer & Generative AI Consultant
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-muted-foreground print:text-black/80">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary print:text-black" />
                  <span>Toronto, Canada</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-primary print:text-black" />
                  <a href="mailto:vishalnextai@gmail.com" className="hover:text-primary print:hover:text-black transition-colors">
                    vishalnextai@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-primary print:text-black" />
                  <a href="tel:+16475515083" className="hover:text-primary transition-colors">
                    +1 (647) 551-5083
                  </a>
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-primary print:text-black" />
                  <a href="https://github.com/v26199" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    github.com/v26199
                  </a>
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="mb-8">
              <h2 className="text-xl font-bold uppercase tracking-wider text-primary print:text-black border-b pb-1.5 mb-3">
                Professional Summary
              </h2>
              <p className="text-sm text-muted-foreground print:text-black leading-relaxed">
                Result-oriented AI/ML Engineer with 7+ years of experience architecting and deploying scalable AI systems, large language models (LLMs), RAG pipelines, and autonomous agent frameworks. Proven history of optimizing model inference speed, reducing latency by 35% through GPU optimizations and quantization, and delivering over $1.2M in annual revenue impact. Strong foundation in NLP, MLOps, computer vision, and cloud architecture (AWS/GCP).
              </p>
            </div>

            {/* Core Competencies */}
            <div className="mb-8">
              <h2 className="text-xl font-bold uppercase tracking-wider text-primary print:text-black border-b pb-1.5 mb-3">
                Skills & Technologies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-sm text-muted-foreground print:text-black">
                <div>
                  <strong>LLM & Agents:</strong> LangGraph, LangChain, CrewAI, GPT-4, Claude, Gemini, Llama
                </div>
                <div>
                  <strong>Databases & Vector DBs:</strong> Qdrant, Pinecone, Redis, PostgreSQL, PGVector, MongoDB
                </div>
                <div>
                  <strong>Backend & Cloud:</strong> Python, FastAPI, Flask, Docker, AWS (SageMaker, EC2), GCP
                </div>
                <div>
                  <strong>Machine Learning:</strong> PyTorch, TensorFlow, scikit-learn, PySpark, TensorRT, CNNs
                </div>
              </div>
            </div>

            {/* Professional Experience */}
            <div className="mb-8">
              <h2 className="text-xl font-bold uppercase tracking-wider text-primary print:text-black border-b pb-1.5 mb-4">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.id} className="space-y-2">
                    <div className="flex justify-between items-start flex-wrap gap-1">
                      <div>
                        <h3 className="text-base font-bold text-foreground print:text-black">
                          {exp.role} <span className="text-primary font-semibold print:text-black">@ {exp.company}</span>
                        </h3>
                        <div className="text-xs text-muted-foreground print:text-black/80 font-medium">
                          {exp.location}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-muted-foreground print:text-black bg-muted print:bg-none px-2.5 py-1 print:p-0 rounded-full shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <div className="text-xs text-muted-foreground print:text-black space-y-1.5">
                      <p><strong>Situation:</strong> {exp.situation}</p>
                      <p><strong>Task:</strong> {exp.task}</p>
                      <div>
                        <strong>Approach & Execution:</strong>
                        <ul className="list-disc list-inside space-y-0.5 mt-1 pl-2">
                          {exp.approach.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <strong>Results & Business Value:</strong>
                        <ul className="list-disc list-inside space-y-0.5 mt-1 pl-2 font-semibold text-primary print:text-black">
                          {exp.results.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mb-8 break-inside-avoid">
              <h2 className="text-xl font-bold uppercase tracking-wider text-primary print:text-black border-b pb-1.5 mb-3">
                Education
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-1 text-sm text-muted-foreground print:text-black">
                  <div>
                    <strong>Master's in AI and Machine Learning</strong>
                    <div className="text-xs">Lambton College • Toronto, Canada</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold">May 2022 – Dec 2023</span>
                    <div className="text-xs">GPA: 3.6 / 4.0</div>
                  </div>
                </div>
                <div className="flex justify-between items-start flex-wrap gap-1 text-sm text-muted-foreground print:text-black">
                  <div>
                    <strong>Bachelor of Engineering in Computer Science</strong>
                    <div className="text-xs">Gujarat Technological University • India</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold">Aug 2016 – Aug 2020</span>
                    <div className="text-xs">GPA: 3.8 / 4.0</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="break-inside-avoid">
              <h2 className="text-xl font-bold uppercase tracking-wider text-primary print:text-black border-b pb-1.5 mb-3">
                Certifications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground print:text-black">
                <div>
                  • <strong>Google Data Analytics Professional</strong> (Google)
                </div>
                <div>
                  • <strong>Applied Machine Learning Professional</strong> (IBM)
                </div>
                <div>
                  • <strong>Generative AI & LLMs Specialist</strong> (iNeuron.ai)
                </div>
                <div>
                  • <strong>Power BI Data Analyst</strong> (Simplilearn)
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}
