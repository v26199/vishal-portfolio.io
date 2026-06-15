import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, ArrowRight } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "AI Blog - LangGraph, RAG, LLMs | Vishal Patel",
  description:
    "Technical articles and tutorials on AI development, RAG systems, AI agents, LangGraph, and production ML.",
  keywords: ["AI Blog", "LangGraph Tutorials", "RAG Articles", "ML Engineering"],
};

const posts = [
  {
    slug: "langgraph-multi-agent-systems",
    title: "Orchestrating Stateful Multi-Agent Systems with LangGraph",
    description: "Learn how to build supervisor routing architectures, maintain persistent state, and construct fault-tolerant multi-agent loops in production.",
    date: "June 10, 2026",
    readTime: "8 min read",
    tags: ["LangGraph", "AI Agents", "Python"],
  },
];

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Hero Section */}
        <section className="py-20 border-b bg-gradient-to-br from-ai-500/5 via-transparent to-cyber-500/5">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-bold mb-6 md:text-5xl">AI Engineering & Architecture Blog</h1>
              <p className="text-xl text-muted-foreground">
                In-depth technical guides and tutorials on building production-ready generative AI systems.
              </p>
            </div>
          </div>
        </section>

        {/* Article Listing */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="space-y-8">
              {posts.map((post) => (
                <Card key={post.slug} className="hover:border-primary/20 transition-all duration-300 bg-background/50 hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] group">
                  <CardHeader>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </CardTitle>
                    <CardDescription className="text-base text-muted-foreground/90 mt-2 leading-relaxed">
                      {post.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button variant="outline" asChild className="border-primary/20 hover:bg-primary/10">
                      <Link href={`/blog/${post.slug}`}>
                        Read Full Article
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon & Newsletter */}
        <section className="py-16 border-t bg-muted/30">
          <div className="container mx-auto px-4 max-w-2xl text-center">
            <h2 className="text-2xl font-bold mb-4">Upcoming Articles</h2>
            <p className="text-muted-foreground mb-8">
              I'm currently writing advanced tutorials on RAG indexing, sub-50ms vector databases, and MLOps deployments.
            </p>
            <ul className="text-left max-w-md mx-auto space-y-2 mb-8 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span>•</span>
                <span>Advanced RAG: Parent-Child Chunking & Re-ranking</span>
              </li>
              <li className="flex items-center gap-2">
                <span>•</span>
                <span>FastAPI Best Practices for Generative AI Backends</span>
              </li>
              <li className="flex items-center gap-2">
                <span>•</span>
                <span>Distributed Ingestion pipelines with GCP Pub/Sub & Cloud Run</span>
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mb-6">
              Subscribe to get notified when new technical content is published.
            </p>
            <Button asChild>
              <a href="mailto:vishubpatel4@gmail.com?subject=Newsletter Subscription">
                Subscribe via Email
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
