import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { NeuralNetworkBackground } from "@/components/ui/neural-network-background";
import { ShaderGradientBackground } from "@/components/ui/shader-gradient-background";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title:
    "Vishal Patel - AI/ML Engineer | Generative AI Consultant | RAG & Agentic AI Developer",
  description:
    "AI Engineer with 7+ years building production AI systems using LLMs, RAG pipelines, AI agents, FastAPI, vector databases, Redis, AWS, and GCP.",
  keywords: [
    "AI Engineer",
    "Generative AI Consultant",
    "RAG Developer",
    "LangGraph Developer",
    "ML Engineer",
    "AI Agent Development",
    "LLM Integration",
    "Machine Learning Engineer",
    "Toronto AI Engineer",
  ],
  authors: [{ name: "Vishal Patel" }],
  creator: "Vishal Patel",
  openGraph: {
    title: "Vishal Patel - AI/ML Engineer | Generative AI Consultant",
    description:
      "Building production AI systems with LLMs, RAG pipelines, and AI agents",
    url: "https://vishalpatel.ai",
    siteName: "Vishal Patel Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal Patel - AI/ML Engineer",
    description: "Building production AI systems with LLMs and AI agents",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vishal Patel",
    jobTitle: "AI/ML Engineer | Generative AI Consultant",
    description:
      "AI Engineer specializing in LLMs, RAG Systems, AI Agents, and Production ML",
    url: "https://vishalpatel.ai",
    sameAs: [
      "https://www.linkedin.com/in/vishal-patel-a3356513b/",
      "https://github.com/v26199",
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Large Language Models",
      "RAG Systems",
      "AI Agents",
      "LangGraph",
      "LangChain",
      "FastAPI",
    ],
    email: "vishalnextai@gmail.com",
    telephone: "+16475515083",
  };

  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ShaderGradientBackground />
          <NeuralNetworkBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

