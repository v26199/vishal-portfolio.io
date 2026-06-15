import { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}

export function generateSEO({
  title,
  description,
  path = "",
  image = "/og-image.jpg",
  keywords = [],
}: SEOProps): Metadata {
  const baseUrl = "https://vishalpatel.ai"; // Update with your actual domain

  const metadata: Metadata = {
    title,
    description,
    keywords: [
      "AI Engineer",
      "Generative AI Consultant",
      "RAG Developer",
      "LangGraph Developer",
      "ML Engineer",
      "Toronto AI Engineer",
      ...keywords,
    ],
    authors: [{ name: "Vishal Patel" }],
    creator: "Vishal Patel",
    openGraph: {
      title,
      description,
      url: `${baseUrl}${path}`,
      siteName: "Vishal Patel - AI/ML Engineer",
      images: [
        {
          url: `${baseUrl}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}${image}`],
    },
    alternates: {
      canonical: `${baseUrl}${path}`,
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

  return metadata;
}

export function generatePersonSchema() {
  return {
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
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Lambton College",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Gujarat Technological University",
      },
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
      "Python",
      "Deep Learning",
      "Natural Language Processing",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Toronto",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    email: "vishubpatel4@gmail.com",
    telephone: "+16478963270",
  };
}

export function generateProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Vishal Patel - AI Consulting Services",
    description:
      "Professional AI consulting services including RAG chatbot development, AI agent systems, document automation, and LLM integration.",
    provider: {
      "@type": "Person",
      name: "Vishal Patel",
    },
    serviceType: [
      "RAG Chatbot Development",
      "AI Agent Development",
      "Document AI Automation",
      "LLM Integration",
      "Machine Learning Consulting",
    ],
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://vishalpatel.ai/contact",
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vishal Patel",
    url: "https://vishalpatel.ai",
    logo: "https://vishalpatel.ai/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      email: "vishubpatel4@gmail.com",
      contactType: "Business Inquiries",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.linkedin.com/in/vishal-patel-a3356513b/",
      "https://github.com/v26199",
    ],
  };
}
