"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  Bot, 
  Megaphone, 
  Video, 
  PhoneCall, 
  Compass, 
  FileText, 
  Cpu, 
  Check, 
  ChevronDown, 
  ArrowRight,
  TrendingUp,
  Users,
  Award,
  Globe,
  Clock,
  Sparkles,
  Workflow,
  Eye,
  Brain
} from "lucide-react";

// Categorized Services
const services = [
  {
    id: "ai-chatbot-development",
    icon: MessageSquare,
    category: "development",
    title: "AI Chatbot Development",
    description: "Build intelligent chatbots powered by your business data to provide accurate, context-aware, and personalized responses.",
    features: [
      "Customer support chatbots",
      "Website AI assistants",
      "WhatsApp and Slack chatbots",
      "Knowledge base assistants",
      "FAQ automation",
      "Multi-language support"
    ],
    technologies: ["OpenAI", "Claude", "Gemini", "FastAPI", "Qdrant"],
    results: "94% CSAT, 24/7 Availability",
    link: "/services/rag-chatbot-development"
  },
  {
    id: "ai-agent-development",
    icon: Bot,
    category: "automation",
    title: "AI Agent Development",
    description: "Design and deploy autonomous AI agents that can execute complex multi-step workflows and automate repetitive operations.",
    features: [
      "Booking and appointment agents",
      "Lead qualification agents",
      "Customer onboarding automation",
      "Email and CRM automation",
      "Multi-agent systems (LangGraph)",
      "Workflow automation"
    ],
    technologies: ["LangGraph", "LangChain", "Redis", "Python", "AWS"],
    results: "65% time saved, 15k+ daily tasks",
    link: "/services/ai-agent-development"
  },
  {
    id: "ai-workflow-automation",
    icon: Workflow,
    category: "automation",
    title: "AI Workflow Automation Services",
    description: "Automate repetitive tasks, CRM integration, email workflows, customer onboarding, and multi-agent systems.",
    features: [
      "Workflow Automation",
      "Booking Agents",
      "CRM Integration",
      "Email Automation",
      "Customer Onboarding",
      "Multi-Agent Systems",
      "Business Process Automation"
    ],
    technologies: ["LangGraph", "FastAPI", "Python", "Resend", "HubSpot"],
    results: "98% accuracy, 60%+ time saved",
    link: "/services/ai-workflow-automation"
  },
  {
    id: "marketing-automation",
    icon: Megaphone,
    category: "automation",
    title: "Marketing Automation",
    description: "Increase customer engagement, nurture leads, and scale your marketing output using intelligent automation pipelines.",
    features: [
      "Email campaign automation",
      "AI content generation",
      "Lead nurturing workflows",
      "Personalized marketing copy",
      "Ad campaign optimization",
      "Customer engagement pipelines"
    ],
    technologies: ["OpenAI", "FastAPI", "Python", "GCP", "Resend"],
    results: "18% higher CTR, 10M+ daily events"
  },
  {
    id: "social-media-automation",
    icon: Video,
    category: "automation",
    title: "Social Media Automation",
    description: "Generate media content, captions, and automate publishing/engagement schedules at scale across platforms.",
    features: [
      "Reel and post generation",
      "Caption creation",
      "Content scheduling",
      "Multi-platform publishing",
      "Audience engagement automation",
      "Brand consistency management"
    ],
    technologies: ["Stable Diffusion", "OpenAI", "Python", "Docker", "FFmpeg"],
    results: "3x content volume, automated"
  },
  {
    id: "voice-call-center",
    icon: PhoneCall,
    category: "automation",
    title: "AI Voice & Call Center Solutions",
    description: "Deliver human-like 24/7 customer support, call summarization, and routing to improve response times.",
    features: [
      "AI voice assistants",
      "Customer support automation",
      "Call summarization",
      "Ticket routing",
      "Email response automation",
      "Helpdesk automation"
    ],
    technologies: ["Whisper", "ElevenLabs", "Vapi", "FastAPI", "Twilio"],
    results: "40% faster latency, 24/7 support"
  },
  {
    id: "recommendation-systems",
    icon: Compass,
    category: "development",
    title: "Recommendation Systems",
    description: "Deliver personalized search, product rankings, and item matches that increase user satisfaction and conversions.",
    features: [
      "Product recommendations",
      "Personalized search",
      "Similar item suggestions",
      "Cross-sell and upsell systems",
      "Customer behavior analysis",
      "Intelligent ranking systems"
    ],
    technologies: ["PyTorch", "SageMaker", "Snowflake", "Ray", "Qdrant"],
    results: "18% CTR increase, $2.4M impact"
  },
  {
    id: "document-ai",
    icon: FileText,
    category: "automation",
    title: "Document AI & Data Extraction",
    description: "Automate document classification, OCR text extraction, and invoice processing from unstructured files.",
    features: [
      "PDF and document processing",
      "OCR and text extraction",
      "Invoice automation",
      "Document classification",
      "Semantic search",
      "Enterprise knowledge assistants"
    ],
    technologies: ["LayoutLMv3", "Detectron2", "Tesseract", "PGVector", "Kafka"],
    results: "70% runtime cut, 94% accuracy",
    link: "/services/document-ai-automation"
  },
  {
    id: "custom-ai-solutions",
    icon: Cpu,
    category: "development",
    title: "Custom AI Software Development",
    description: "End-to-end custom AI development, strategy consulting, and cloud system architecture tailored to your business.",
    features: [
      "Generative AI applications",
      "Custom AI software development",
      "API integrations",
      "Cloud deployment",
      "AI strategy consulting",
      "Production-ready AI systems"
    ],
    technologies: ["Python", "Docker", "Kubernetes", "AWS", "GCP", "Azure"],
    results: "99.9% uptime, production-ready",
    link: "/services/custom-ai-development"
  },
  {
    id: "computer-vision-ocr",
    icon: Eye,
    category: "development",
    title: "Computer Vision & OCR",
    description: "Deploy custom YOLO models, object trackers, semantic segmentations, and high-fidelity text extraction pipelines.",
    features: [
      "Object detection & tracking",
      "Semantic & instance segmentation",
      "Custom OCR & text extraction",
      "Image classification & tagging",
      "Real-time video frame analytics",
      "Document structural parsing"
    ],
    technologies: ["PyTorch", "YOLOv8", "OpenCV", "TensorRT", "Triton"],
    results: "Sub-50ms latency, 97% mAP",
    link: "/services/machine-learning-engineering"
  },
  {
    id: "deep-learning-nlp",
    icon: Brain,
    category: "development",
    title: "Deep Learning & Custom NLP",
    description: "Train custom sentiment classifiers, named-entity recognition models, sequence-to-sequence models, and fine-tune open weights.",
    features: [
      "Custom NLP model training",
      "Named-entity recognition (NER)",
      "Model fine-tuning (QLoRA)",
      "Sentiment & text classification",
      "Speech recognition (Whisper)",
      "Model optimization & MLflow"
    ],
    technologies: ["PyTorch", "HuggingFace", "Transformers", "QLoRA", "MLflow"],
    results: "95% model accuracy, custom weights",
    link: "/services/machine-learning-engineering"
  }
];

const categories = [
  { id: "all", label: "All Solutions" },
  { id: "automation", label: "Workflow Automation" },
  { id: "development", label: "Custom AI & ML Dev" }
];

const metrics = [
  { value: "5+", label: "Years Experience", icon: Award },
  { value: "20+", label: "AI Projects Delivered", icon: TrendingUp },
  { value: "10+", label: "Industries Served", icon: Globe },
  { value: "Thousands", label: "Users Supported", icon: Users }
];

const valueProps = [
  "5+ Years of AI & Machine Learning Experience",
  "Production-Ready Solutions",
  "End-to-End Development and Deployment",
  "FastAPI, Python, AWS, GCP Expertise",
  "Scalable and Cost-Effective Architectures",
  "Ongoing Support and Optimization"
];

const techCategories = [
  { name: "Languages & Frameworks", items: ["Python", "FastAPI", "TypeScript", "Next.js"] },
  { name: "AI & Agents", items: ["LangGraph", "LangChain", "CrewAI", "OpenAI", "Claude", "Gemini", "Hugging Face"] },
  { name: "Databases & Vector Search", items: ["PostgreSQL", "Redis", "Qdrant", "Pinecone", "PGVector"] },
  { name: "Infra & Cloud", items: ["Docker", "Kubernetes", "AWS", "GCP", "Azure", "Ray"] }
];

const industries = [
  { name: "E-Commerce", desc: "Customer support chatbots, product recommendation feeds, and automated email marketing." },
  { name: "Healthcare", desc: "Virtual patient assistants, document scanning, and automated appointment bookings." },
  { name: "Finance", desc: "Knowledge base retrieval, document intelligence audits, and automated workflows." },
  { name: "Real Estate", desc: "Automated lead qualification, property recommendations, and CRM sync." },
  { name: "Education", desc: "Interactive learning assistants, quiz/content generation, and knowledge databases." },
  { name: "SaaS and Startups", desc: "AI copilots, serverless backend engines, and customer support ticket triaging." }
];

const engagementModels = [
  { title: "Project-Based Development", desc: "Define a clear scope, milestones, and deliverables for your AI system build." },
  { title: "AI Consulting", desc: "Strategic advice on feasibility, model selection, prompt tuning, and system design." },
  { title: "Fractional AI Engineer", desc: "Part-time senior AI engineering resources integrated into your product sprints." },
  { title: "Long-Term Partnership", desc: "Continuous model monitoring, database updates, cost optimizations, and bug support." },
  { title: "Team Augmentation", desc: "Accelerate your development cycle by adding high-level AI expertise to your current engineering group." },
  { title: "Technical Architecture Reviews", desc: "Code audits, performance optimization, and API cost reduction evaluations." }
];

const timelineSteps = [
  { step: "1", title: "Discovery & Planning", duration: "1-3 Days", desc: "Aligning on requirements, feasibility checks, selecting LLM models, and budgeting." },
  { step: "2", title: "Prototype (POC)", duration: "3 Weeks Max", desc: "Building a functional proof of concept to validate system prompt outputs and response models." },
  { step: "3", title: "MVP Development", duration: "4-5 Weeks", desc: "Implementing core database integration, API schemas, UI/UX bindings, and main workflows." },
  { step: "4", title: "Production Deployment", duration: "4-8 Weeks", desc: "Deploying serverless containers, setting up auto-scaling rules, and configuring evaluation logs." },
  { step: "5", title: "Monitoring & Support", duration: "Ongoing", desc: "Monitoring drift values, applying prompt improvements, and performing monthly scaling checks." }
];

const faqs = [
  {
    question: "How much does a custom AI solution or chatbot cost?",
    answer: "Costs depend entirely on scope, model selection, integrations, and complexity. Simple chatbot assistants can start at a few thousand dollars, while custom multi-agent workflows or enterprise RAG systems with deep database integrations range higher. We provide a full cost breakdown during discovery."
  },
  {
    question: "How long does a typical AI project take?",
    answer: "A custom Prototype (POC) is typically completed in 3 weeks max. A fully integrated Minimum Viable Product (MVP) ready for user testing is delivered in 4 to 5 weeks. Larger enterprise integrations or fine-tuning models from scratch range from 6 to 10 weeks."
  },
  {
    question: "Which LLMs do you work with, and how is data privacy handled?",
    answer: "I work with all major closed-source APIs (GPT-4, Claude 3.5, Gemini 1.5) as well as self-hosted, open-source models (Llama 3.1, Mistral, Qwen). For clients requiring complete data privacy and security, we deploy and host open-source models within your own private cloud infrastructure (AWS VPC, GCP VPC). This ensures that your proprietary data never leaves your environment and is completely secure."
  },
  {
    question: "Can you integrate AI systems with our existing CRM, databases, or SaaS tools?",
    answer: "Yes. Using tool-calling and API gateway integrations, I can connect AI agents and RAG pipelines to tools like Salesforce, HubSpot, Zendesk, Slack, PostgreSQL, MongoDB, and standard REST APIs."
  },
  {
    question: "Do you sign Non-Disclosure Agreements (NDAs)?",
    answer: "Absolutely. I respect intellectual property and data security. I regularly sign NDAs with clients before discussing any proprietary data or system designs."
  },
  {
    question: "Can you deploy solutions on AWS, GCP, or Azure?",
    answer: "Yes. I have extensive cloud infrastructure experience and can deploy your solutions on any major cloud platform, using serverless containers (AWS Lambda, Google Cloud Run) or managed Kubernetes (GKE, EKS) based on your scaling needs."
  },
  {
    question: "What is your support structure after deployment?",
    answer: "I offer ongoing monthly support packages for model monitoring (tracking drift and hallucination rates), prompt tuning, database updates, cost optimizations, and bug fixes to ensure the system remains reliable."
  },
  {
    question: "Do you work with early-stage startups?",
    answer: "Yes! I love working with startups. I help define lean architectures, implement rapid MVPs, and design cost-effective serverless models that let you iterate quickly without huge monthly API bills."
  }
];

export function ServicesPageClient() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const filteredServices = services.filter(
    (service) => activeCategory === "all" || service.category === activeCategory
  );

  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground pb-20 relative overflow-hidden">
        {/* Decorative Background bubbles */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ai-500/10 via-transparent to-cyber-500/6 dark:from-ai-500/5 dark:to-cyber-500/3 pointer-events-none" />
        <div className="absolute top-[300px] left-[-100px] -z-10 h-96 w-96 rounded-full bg-ai-500/10 dark:bg-ai-500/3 blur-[130px] animate-pulse pointer-events-none" />
        <div className="absolute top-[800px] right-[-100px] -z-10 h-96 w-96 rounded-full bg-cyber-500/10 dark:bg-cyber-500/3 blur-[130px] animate-pulse pointer-events-none" />

        {/* Hero Section */}
        <section className="py-20 md:py-28 text-center relative max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl mb-6">
              AI Consulting Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Helping businesses automate operations, improve customer engagement, and scale with custom AI solutions.
            </p>
            <Button size="lg" asChild className="rounded-full shadow-[0_4px_20px_rgba(14,165,233,0.15)]">
              <Link href="/contact">
                Book a Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </section>

        {/* Trust Metrics Dashboard */}
        <section className="py-12 bg-muted/10 border-y border-border/20 mb-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.3 }}
                    className="flex flex-col items-center p-4"
                  >
                    <div className="p-3 rounded-full bg-primary/10 border border-primary/20 text-primary mb-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-3xl font-extrabold text-primary md:text-4xl mb-1.5 leading-none">
                      {metric.value}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {metric.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Pillars Section */}
        <section className="py-12 max-w-6xl mx-auto px-4 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">Core Consulting Pillars</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
              I specialize in three primary high-value domains to deliver the highest business impact and ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Pillar 1: AI Workflow Automation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex"
            >
              <div className="w-full rounded-2xl border border-cyber-500/30 bg-gradient-to-b from-cyber-500/5 to-transparent p-6 flex flex-col justify-between hover:shadow-[0_0_30px_rgba(20,184,166,0.1)] transition-all group relative overflow-hidden bg-background/50">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-cyber-500 to-transparent" />
                <div>
                  <Badge className="bg-cyber-500/10 text-cyber-400 border-cyber-500/20 mb-4">⭐ AI Workflow Automation</Badge>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-cyber-400 transition-colors">AI Workflow Automation Services</h3>
                  <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
                    Automate repetitive tasks, CRM updates, customer onboarding, and multi-agent system runs with custom-built, secure workflows.
                  </p>
                  
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/80 mb-3">Included Capabilities:</h4>
                  <ul className="grid grid-cols-1 gap-2 mb-8">
                    {[
                      "Workflow Automation",
                      "Booking Agents",
                      "CRM Integration",
                      "Email Automation",
                      "Customer Onboarding",
                      "Multi-Agent Systems",
                      "Business Process Automation"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Check className="h-3.5 w-3.5 text-cyber-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border-t border-border/20 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-auto">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyber-400">
                    Target: 65%+ Time Saved
                  </div>
                  <Button asChild className="bg-cyber-500 hover:bg-cyber-600 text-white rounded-full size-sm text-xs py-1 px-3">
                    <Link href="/services/ai-workflow-automation">
                      Explore Pillar <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Pillar 2: Custom AI Software Development */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex"
            >
              <div className="w-full rounded-2xl border border-primary/30 bg-gradient-to-b from-primary/5 to-transparent p-6 flex flex-col justify-between hover:shadow-[0_0_30px_rgba(14,165,233,0.1)] transition-all group relative overflow-hidden bg-background/50">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-transparent" />
                <div>
                  <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">⭐ Custom AI Development</Badge>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">Custom AI Software Development</h3>
                  <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
                    Build scalable, production-ready AI applications tailored to your business needs, from enterprise RAG to custom LLM platforms.
                  </p>
                  
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/80 mb-3">Included Capabilities:</h4>
                  <ul className="grid grid-cols-1 gap-2 mb-8">
                    {[
                      "Generative AI Applications",
                      "AI Chatbots",
                      "AI Agents",
                      "Recommendation Systems",
                      "Document AI",
                      "API Integrations",
                      "Cloud Deployment"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border-t border-border/20 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-auto">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    Target: Custom-Built Scale
                  </div>
                  <Button asChild className="rounded-full size-sm text-xs py-1 px-3">
                    <Link href="/services/custom-ai-development">
                      Explore Pillar <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Pillar 3: Machine Learning & Computer Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex"
            >
              <div className="w-full rounded-2xl border border-primary/30 bg-gradient-to-b from-primary/5 to-transparent p-6 flex flex-col justify-between hover:shadow-[0_0_30px_rgba(14,165,233,0.1)] transition-all group relative overflow-hidden bg-background/50">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-cyber-500 to-transparent" />
                <div>
                  <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">⭐ Deep Learning & CV</Badge>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">Machine Learning & Computer Vision</h3>
                  <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
                    Deploy custom neural networks, computer vision pipelines, and deep learning models for intelligent feature extraction.
                  </p>
                  
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/80 mb-3">Included Capabilities:</h4>
                  <ul className="grid grid-cols-1 gap-2 mb-8">
                    {[
                      "Computer Vision & OCR",
                      "Model Fine-Tuning",
                      "NLP & NER Tasks",
                      "Custom CNN Training",
                      "MLOps & Scalings",
                      "Edge Deployment",
                      "Predictive Analytics"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border-t border-border/20 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-auto">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    Target: Production Runtimes
                  </div>
                  <Button asChild className="rounded-full bg-primary hover:bg-primary/95 text-white size-sm text-xs py-1 px-3">
                    <Link href="/services/machine-learning-engineering">
                      Explore Pillar <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Detailed Capabilities Header */}
        <section className="mt-12 mb-6 max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">Detailed Capabilities & Solutions</h2>
          <p className="text-xs text-muted-foreground max-w-md mx-auto mb-4">
            Filter below to view the detailed software integrations and outcomes of my AI solutions.
          </p>
        </section>

        {/* Filter Tabs */}
        <section className="mb-12 max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2 border-b border-border/30 pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "text-primary-foreground bg-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground bg-muted/20 hover:bg-muted/40 border border-border/25"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Services Grid with Animations */}
        <section className="mb-24 max-w-6xl mx-auto px-4">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="flex"
                >
                  <Card className="w-full flex flex-col justify-between hover:border-primary/30 transition-all duration-300 bg-background/60 hover:shadow-[0_0_25px_rgba(14,165,233,0.08)] border-border/40 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/30 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

                    <div>
                      <CardHeader className="pb-4">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-110 transition-transform">
                            <service.icon className="h-6 w-6" />
                          </div>
                          <div>
                            <CardTitle className="text-xl font-bold mb-1.5">{service.title}</CardTitle>
                            <CardDescription className="text-sm leading-relaxed">
                              {service.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="pb-4">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-3">
                          Services Include:
                        </h4>
                        <ul className="space-y-2 mb-6">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                              <span className="text-primary font-bold mt-0.5 shrink-0">✓</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </div>

                    <CardContent className="pt-4 border-t border-border/20 bg-muted/10">
                      <div className="flex flex-col gap-3">
                        {/* Technologies */}
                        <div className="flex flex-wrap gap-1.5">
                          {service.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-[10px] py-0 px-2 font-medium bg-muted/40 border border-border/10">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        {/* Outcomes */}
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                            Outcomes: {service.results}
                          </span>
                          {service.link && (
                            <Link 
                              href={service.link} 
                              className="text-[10px] font-bold text-cyber-400 hover:text-cyber-300 transition-colors flex items-center gap-1"
                            >
                              Learn More <ArrowRight className="h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Why Work With Me & Tech Stack */}
        <section className="py-20 border-y border-border/20 bg-muted/10 mb-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Value Propositions */}
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight mb-4">Why Work With Me?</h2>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  I don't just sell tools. I develop scalable, cost-effective architectures designed to solve business bottlenecks and yield quantifiable ROI.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {valueProps.map((prop, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-background/50 border border-border/30 hover:border-primary/30 transition-colors">
                      <div className="h-5 w-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                        <Check className="h-3 w-3 font-bold" />
                      </div>
                      <span className="text-xs font-semibold text-foreground/95 leading-snug">{prop}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies We Use */}
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight mb-4">Technologies We Use</h2>
                <div className="space-y-4">
                  {techCategories.map((cat, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-background/50 border border-border/30">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                        {cat.name}
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.items.map((item) => (
                          <Badge key={item} variant="outline" className="text-xs py-0.5 px-2.5 font-medium border-border/50 text-foreground bg-muted/10">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typical Project Timeline */}
        <section className="mb-24 max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-4">Typical Project Timeline</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto text-sm">
            Our agile, outcomes-first process designed to take your systems from requirements to production deployment.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {timelineSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.3 }}
                className="relative flex flex-col p-5 rounded-xl bg-background/50 border border-border/30 hover:border-primary/30 hover:bg-background transition-all group shadow-sm"
              >
                {/* Visual Top Line indicator */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-primary/20 group-hover:bg-primary transition-colors rounded-t-xl" />
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold text-muted-foreground/30 group-hover:text-primary/30 transition-colors">
                    0{step.step}
                  </span>
                  <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full shrink-0">
                    <Clock className="h-3 w-3 mr-1" />
                    {step.duration}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-tight">
                  {step.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Industries Served */}
        <section className="py-20 border-y border-border/20 bg-muted/10 mb-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-4">Industries We Serve</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto text-sm">
              Custom AI integrations structured to align with compliance standards and user needs across different sectors.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-background border border-border/30 hover:border-primary/20 hover:shadow-md transition-all">
                  <h4 className="text-sm font-bold text-foreground mb-2">{ind.name}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{ind.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Engagement Models */}
        <section className="mb-24 max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-4">Engagement Models</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto text-sm">
            Whether you need a full prototype, team augmentation, or fractional oversight, we have models that fit your budget.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engagementModels.map((model, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-background/50 border border-border/30 hover:border-primary/30 transition-all flex flex-col justify-between group">
                <div>
                  <h4 className="text-base font-bold text-foreground mb-2.5 group-hover:text-primary transition-colors leading-tight">
                    {model.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {model.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-24 max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-background/40 border border-border/30 rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-5 text-left font-bold text-sm sm:text-base text-foreground/95 hover:bg-muted/10 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-border/10"
                      >
                        <div className="p-5 text-xs sm:text-sm text-muted-foreground leading-relaxed bg-muted/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-4">
          <div className="rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/10 to-cyber-500/5 p-8 md:p-12 text-center shadow-md relative overflow-hidden group">
            {/* Visual Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <h2 className="text-3xl font-extrabold mb-4 tracking-tight">
              Ready to Build Your AI Solution?
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Let's map out your project timelines, model preferences, and feasibility requirements during a free 30-minute discovery call.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="rounded-full shadow-md">
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="rounded-full hover:bg-primary/5">
                <Link href="/case-studies">View Case Studies</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
