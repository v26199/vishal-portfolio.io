"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock } from "lucide-react" // Icons fixed;

const recentPosts = [
  {
    slug: "langgraph-multi-agent-systems",
    title: "Orchestrating Multi-Agent Workflows with LangGraph",
    description: "Learn how to build supervisor routing architectures, maintain persistent state, and construct fault-tolerant multi-agent loops in production.",
    date: "June 10, 2026",
    readTime: "8 min read",
    tags: ["LangGraph", "AI Agents", "Python"],
  },
  {
    slug: "rag-production-patterns",
    title: "Advanced RAG Patterns: Parent-Child Chunking & Re-ranking",
    description: "A deep dive into optimizing enterprise document search. Explore how separating query embedding chunks from generation context yields high-accuracy responses.",
    date: "May 28, 2026",
    readTime: "10 min read",
    tags: ["RAG", "Vector DB", "Search"],
  },
];

export function BlogPreview() {
  return (
    <section className="py-20 bg-muted/10 border-b" id="blog">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 max-w-5xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Latest Technical Articles
            </h2>
            <p className="text-lg text-muted-foreground">
              Deep dives into production RAG pipelines, multi-agent orchestrations, and cloud-native MLOps architectures.
            </p>
          </div>
          <Button variant="outline" asChild className="mt-4 md:mt-0 border-primary/20 hover:bg-primary/10">
            <Link href="/blog">
              Read All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {recentPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col border border-muted bg-background hover:border-primary/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] group">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                    {post.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between pt-0">
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <Button variant="link" asChild className="p-0 text-primary font-semibold hover:no-underline group">
                      <Link href={`/blog/${post.slug}`}>
                        Read Article
                        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
