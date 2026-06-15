import { Metadata } from "next";
import { ServicesPageClient } from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "AI Consulting Services - RAG, AI Agents, LLM Integration | Vishal Patel",
  description:
    "Professional AI engineering services. Specializing in RAG chatbot systems, autonomous AI agents, marketing automation, voice solutions, and custom AI platforms.",
  keywords: [
    "AI Consulting",
    "RAG Chatbot Development",
    "AI Agent Development",
    "Marketing Automation AI",
    "Voice AI Call Center",
    "Recommendation Systems",
    "Document AI Automation",
  ],
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
