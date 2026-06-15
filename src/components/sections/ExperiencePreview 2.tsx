"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { experiences } from "@/lib/data/experience";
import { Briefcase, ArrowRight } from "lucide-react";

export function ExperiencePreview() {
  // Show first 2 experiences on home page (Vaaryan and CTCL which are AI/ML focused)
  const homeExperiences = experiences.slice(0, 2);

  return (
    <section className="py-20 bg-background border-b" id="experience">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 max-w-5xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Work Experience
            </h2>
            <p className="text-lg text-muted-foreground">
              A track record of engineering scalable ML infrastructure and orchestrating autonomous workflows for SaaS and enterprise systems.
            </p>
          </div>
          <Button variant="outline" asChild className="mt-4 md:mt-0 border-primary/20 hover:bg-primary/10">
            <Link href="/about#experience">
              Full Career Journey
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:w-[2px] before:bg-muted/30">
          {homeExperiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`flex flex-col md:flex-row items-stretch gap-8 relative ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Center Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 h-8 w-8 rounded-full border-4 border-background bg-primary flex items-center justify-center text-primary-foreground z-10">
                <Briefcase className="h-3.5 w-3.5" />
              </div>

              {/* Card Container */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                <Card className="hover:border-primary/20 transition-all duration-300 bg-background/50 hover:shadow-[0_0_20px_rgba(0,0,0,0.15)]">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <CardTitle className="text-xl font-bold">{exp.role}</CardTitle>
                        <CardDescription className="text-sm font-semibold text-primary mt-0.5">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <span className="text-xs font-semibold text-muted-foreground bg-muted px-2.5 py-1 rounded-full shrink-0">
                        {exp.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground italic leading-relaxed">
                      <strong>Situation:</strong> {exp.situation}
                    </p>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-1.5">Key Outcomes</h4>
                      <ul className="space-y-1 text-xs text-muted-foreground list-disc list-inside">
                        {exp.results.slice(0, 3).map((res, i) => (
                          <li key={i}>{res}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[10px] py-0 px-2 font-medium">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Spacing for layout */}
              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
