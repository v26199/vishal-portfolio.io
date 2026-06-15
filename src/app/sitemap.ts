import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vishalpatel.ai";

  // Base routes
  const routes = [
    "",
    "/about",
    "/services",
    "/services/rag-chatbot-development",
    "/services/ai-agent-development",
    "/services/ai-workflow-automation",
    "/services/document-ai-automation",
    "/services/custom-ai-development",
    "/services/machine-learning-engineering",
    "/projects",
    "/case-studies",
    "/case-studies/immigration-rag-system",
    "/case-studies/multimodal-ai-pipeline",
    "/case-studies/crop-disease-detection",
    "/blog",
    "/contact",
    "/resume",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/services/") || route.startsWith("/case-studies/") ? 0.85 : 0.75,
  }));
}
