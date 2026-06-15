"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink } from "lucide-react";
import { featuredProjects } from "@/lib/data/projects";
import { TiltCard } from "@/components/ui/tilt-card";

export function FeaturedProjects() {
  return (
    <section className="py-20 bg-muted/10 border-b" id="projects">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Featured AI & Engineering Projects
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore production implementations showing how I solve business bottlenecks using machine learning and advanced agent routing.
            </p>
          </div>
          <Button variant="outline" asChild className="mt-4 md:mt-0 border-primary/20 hover:bg-primary/10">
            <Link href="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TiltCard className="h-full">
                <Card className="h-full flex flex-col border border-muted/50 bg-background/50 hover:border-primary/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,0,0,0.2)] group backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {project.tags[0]}
                    </span>
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                      Featured
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground min-h-[60px] line-clamp-3 leading-relaxed mt-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between pt-0">
                  <div className="space-y-4">
                    {/* Metrics Highlights */}
                    {project.metrics && (
                      <div className="grid grid-cols-2 gap-3 border-y border-muted/30 py-3 my-4">
                        {project.metrics.slice(0, 2).map((m) => (
                          <div key={m.label}>
                            <div className="text-xs text-muted-foreground">{m.label}</div>
                            <div className="text-base font-bold text-primary">{m.value}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Technologies list */}
                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded bg-muted/60 px-2 py-0.5 text-[10px] font-medium text-foreground/80 border border-muted/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-muted/30">
                    <Button variant="ghost" size="sm" asChild className="flex-1 text-xs hover:bg-muted/50">
                      <Link href={`/case-studies/${project.id === "immigration-rag" ? "immigration-rag-system" : project.id === "multimodal-ai" ? "multimodal-ai-pipeline" : "crop-disease-detection"}`}>
                        Case Study
                      </Link>
                    </Button>
                    
                    {project.github && (
                      <Button variant="outline" size="icon" className="h-9 w-9 rounded-full border-muted" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          <span className="sr-only">GitHub Code</span>
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
